"""
Genera docentes nuevos y los agrega a `Base Datos/Docentes.js` (el respaldo).

Consume:
  - `rut.csv`: RUTs válidos no usados por docentes ni alumnos.
  - `Catalogos/nombres_docentes.csv`: científicos famosos y doctores ficticios (nombre, prefijo, tipo).
  - `Catalogos/*.csv`: categorías, dedicaciones, modalidades y días.
  - `Base Datos/Cursos.js`: cursos del área del docente (por prefijo) y su departamento.

Uso:
  py "script/NuevoDocente.py" --n 3                             # simulación
  py "script/NuevoDocente.py" --n 2 --tipo cientifico --aplicar
  py "script/NuevoDocente.py" --n 1 --prefijo FIS --aplicar --cargar
  py "script/NuevoDocente.py" --n 1 --seed 7 --aplicar

Por defecto NO escribe nada. `--aplicar` actualiza Docentes.js; `--cargar` además inserta en MongoDB.
Después de aplicar conviene validar: py "script/Validaciones.py".
"""

import argparse
import random
import sys

import Comun as C
from NuevoAlumno import slug

DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"]
BLOQUES = [[1, 2], [3, 4], [5, 6], [7, 8]]


class Generador:
    def __init__(self, args):
        self.rnd = random.Random(args.seed)
        self.args = args
        self.docentes, self.pre, self.post = C.leer_js(C.DIR_JS / "Docentes.js")
        self.ofertas_existentes, self.pre_o, self.post_o = C.leer_js(C.DIR_JS / "Ofertas.js")
        self.ofertas_por_docente = {}
        alumnos, _, _ = C.leer_js(C.DIR_JS / "Alumnos.js")
        funcionarios, _, _ = C.leer_js(C.DIR_JS / "Funcionarios.js")
        self.ruts_usados = ({d["rut"] for d in self.docentes} | {a["rut"] for a in alumnos}
                            | {f["rut"] for f in funcionarios})
        self.nombres_usados = {d["datos_personales"]["nombre"] for d in self.docentes}
        self.cursos = C.leer_js(C.DIR_JS / "Cursos.js")[0]
        self.departamentos = {d["codigo_departamento"]: d["nombre"] for d in C.leer_js(C.DIR_JS / "Departamentos.js")[0]}
        self.categorias = C.catalogo("categorias_docente")
        self.dedicaciones = C.catalogo("dedicaciones")
        self.modalidades = C.catalogo("modalidades")
        pool = [f["rut"].strip() for f in C.leer_csv(C.RAIZ / "rut.csv")]
        self.ruts_libres = [r for r in dict.fromkeys(pool) if r not in self.ruts_usados and C.rut_valido(r)]
        nombres = C.leer_csv(C.DIR_CATALOGOS / "nombres_docentes.csv")
        if args.tipo:
            nombres = [n for n in nombres if n["tipo"] == args.tipo]
        if args.prefijo:
            nombres = [n for n in nombres if n["prefijo"] == args.prefijo]
        self.nombres_libres = [n for n in nombres if n["nombre"] not in self.nombres_usados]
        self.rnd.shuffle(self.nombres_libres)

    def perfil(self, nombre, prefijo, rut, nombre_departamento):
        """Documento del docente (perfil), sin cursos embebidos."""
        return {
            "rut": rut,
            "datos_personales": {
                "nombre": nombre,
                "fecha_nacimiento": C.ISODate(f"{self.rnd.randint(1950, 1985)}-"
                                              f"{self.rnd.randint(1, 12):02d}-{self.rnd.randint(1, 28):02d}"),
                "correo": f"{slug(nombre)}@universidad.cl",
                "telefono": f"9{self.rnd.randint(10000000, 99999999)}",
                "direccion": f"Departamento de {nombre_departamento}",
            },
            "datos_academicos": {
                "anio_contratacion": self.rnd.randint(2010, 2023),
                "departamento": prefijo,
                "cargo": ["Académico", "Investigador"],
                "dedicacion": self.rnd.choice(self.dedicaciones),
                "grado_academico": f"Doctor en {nombre_departamento}",
                "areas_de_especializacion": [nombre_departamento],
                "categoria": self.rnd.choice(self.categorias),
            },
            "publicaciones": [],
        }

    def generar(self):
        a = self.args
        if not self.ruts_libres:
            sys.exit("No quedan RUTs libres en rut.csv.")
        if not self.nombres_libres:
            sys.exit("No quedan nombres libres con esos filtros en Catalogos/nombres_docentes.csv.")

        persona = self.nombres_libres.pop(0)
        nombre, prefijo = persona["nombre"], persona["prefijo"]
        if self.args.desvinculados:
            # Docente sin carga: mismo perfil, pero sin cursos ni ofertas.
            departamento = prefijo
            nombre_departamento = self.departamentos.get(departamento, departamento)
            rut = self.ruts_libres.pop(0)
            self.ofertas_por_docente[rut] = []
            return self.perfil(nombre, prefijo, rut, nombre_departamento)
        del_area = [c for c in self.cursos if c["codigo_curso"].startswith(prefijo)]
        if not del_area:
            sys.exit(f"No hay cursos con prefijo {prefijo} en Cursos.js.")
        departamento = del_area[0]["departamento"]
        nombre_departamento = self.departamentos[departamento]
        rut = self.ruts_libres.pop(0)

        # Dos cursos del área: uno inicial y otro avanzado, en semestres distintos.
        elegidos = [del_area[0], del_area[min(3, len(del_area) - 1)]][:a.cursos]
        cursos, horarios = [], []
        dias = self.rnd.sample(DIAS, len(DIAS))
        for i, curso in enumerate(elegidos):
            secciones = [1] if self.rnd.random() < 0.5 else [1, 2]
            anio = a.anio
            semestre = i + 1
            cursos.append({
                "codigo_curso": curso["codigo_curso"],
                "anio": anio,
                "semestre": semestre,
                "secciones": secciones,
                "modalidad": self.rnd.choice(self.modalidades),
                "evaluacion": self.rnd.choice(C.ESQUEMAS),
            })
            for j, seccion in enumerate(secciones):
                horarios.append({
                    "dia": dias[(i * 2 + j) % len(dias)],
                    "bloque_horario": self.rnd.choice(BLOQUES),
                    "codigo_curso": curso["codigo_curso"],
                    "anio": anio,
                    "semestre": semestre,
                    "seccion": seccion,
                })

        publicaciones = [{
            "titulo": f"Avances en la enseñanza de {curso['nombre']}",
            "anio": a.anio - 1,
            "revista": f"Revista de {nombre_departamento}",
            "tipo_publicacion": "Artículo de revista",
        } for curso in elegidos[:1]]

        docente = self.perfil(nombre, prefijo, rut, nombre_departamento)
        docente["publicaciones"] = publicaciones
        # Los cursos del docente se materializan como ofertas, una por sección.
        # Si la oferta ya existe (mismo id_oferta), se agrega el docente a ella en vez de duplicarla.
        existentes = {o["id_oferta"]: o for o in self.ofertas_existentes}
        ofertas = []
        for c in cursos:
            for seccion in c["secciones"]:
                oid = f"{c['codigo_curso']}-{c['anio']}-{c['semestre']}-{seccion}"
                hs = [{"dia": h["dia"], "bloque_horario": h["bloque_horario"]} for h in horarios
                      if h["codigo_curso"] == c["codigo_curso"] and h["seccion"] == seccion]
                if oid in existentes:
                    if rut not in existentes[oid]["rut_docentes"]:
                        existentes[oid]["rut_docentes"].append(rut)
                    continue
                ofertas.append({
                    "id_oferta": oid,
                    "codigo_curso": c["codigo_curso"],
                    "anio": c["anio"],
                    "semestre": c["semestre"],
                    "seccion": seccion,
                    "rut_docentes": [rut],
                    "modalidad": c["modalidad"],
                    "evaluacion": c["evaluacion"],
                    "horarios": hs,
                })
        self.ofertas_por_docente[rut] = ofertas
        assert C.rut_valido(rut) and rut not in self.ruts_usados
        return docente


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--n", type=int, default=1, help="Cantidad de docentes. Por defecto: 1.")
    ap.add_argument("--tipo", choices=["cientifico", "ficticio"], help="Filtra el pool de nombres.")
    ap.add_argument("--prefijo", help="Prefijo del área (FIS, MAT, INF, BIO, ...).")
    ap.add_argument("--cursos", type=int, default=2, choices=[1, 2], help="Cursos que dicta. Por defecto: 2.")
    ap.add_argument("--desvinculados", action="store_true",
                    help="Genera docentes sin ofertas asignadas (investigadores, sin carga docente).")
    ap.add_argument("--anio", type=int, default=2023, help="Año de los cursos. Por defecto: 2023.")
    ap.add_argument("--seed", type=int, help="Semilla aleatoria.")
    ap.add_argument("--aplicar", action="store_true", help="Escribe los docentes en Docentes.js.")
    ap.add_argument("--cargar", action="store_true", help="Además inserta en MongoDB (requiere --aplicar).")
    ap.add_argument("--db", default="university", help="Base de destino si usas --cargar.")
    args = ap.parse_args()

    gen = Generador(args)
    nuevos = [gen.generar() for _ in range(args.n)]
    for d in nuevos:
        da = d["datos_academicos"]
        ofertas = gen.ofertas_por_docente[d["rut"]]
        print(f"\n{d['datos_personales']['nombre']} ({d['rut']}) - {gen.departamentos[da['departamento']]}, "
              f"{len(ofertas)} ofertas")
        print(C.serializar(d, 1))

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar para guardar en Docentes.js.")
        return

    ofertas_nuevas = [o for d in nuevos for o in gen.ofertas_por_docente[d["rut"]]]
    C.escribir_js(C.DIR_JS / "Docentes.js", gen.docentes + nuevos, gen.pre, gen.post,
                  lambda d: d["datos_personales"]["nombre"])
    C.escribir_js(C.DIR_JS / "Ofertas.js", gen.ofertas_existentes + ofertas_nuevas,
                  gen.pre_o, gen.post_o, lambda o: o["id_oferta"])
    print(f"\nDocentes.js actualizado: {len(gen.docentes) + len(nuevos)} docentes.")
    print(f"Ofertas.js actualizado: {len(gen.ofertas_existentes) + len(ofertas_nuevas)} ofertas.")

    if args.cargar:
        from CargarDatos import a_bson
        from pymongo import MongoClient
        db = MongoClient("mongodb://localhost:27017", serverSelectionTimeoutMS=5000)[args.db]
        db.docentes.insert_many([a_bson(d) for d in nuevos])
        db.ofertas.insert_many([a_bson(o) for o in ofertas_nuevas])
        print(f"{args.db}.docentes: {len(nuevos)} docentes insertados.")
        print(f"{args.db}.ofertas: {len(ofertas_nuevas)} ofertas insertadas.")


if __name__ == "__main__":
    main()
