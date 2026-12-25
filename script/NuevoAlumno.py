"""
Genera alumnos nuevos y los agrega a `Base Datos/Alumnos.js` (el respaldo).

Consume:
  - `rut.csv`: RUTs válidos no usados por alumnos ni docentes.
  - `Catalogos/nombres_alumnos.csv`: nombres temáticos (Bob Esponja, Marvel, DC).
  - `Catalogos/*.csv`: carreras, becas, fraternidades, deportes, géneros.
  - `Base Datos/Cursos.js`: los cursos que cursa cada alumno (por prefijo de su carrera).

Uso:
  py "script/NuevoAlumno.py" --n 3                              # simulación: solo muestra los alumnos
  py "script/NuevoAlumno.py" --n 2 --franquicia Marvel --aplicar
  py "script/NuevoAlumno.py" --n 1 --carrera INF --anio-ingreso 2022 --aplicar --cargar
  py "script/NuevoAlumno.py" --n 1 --seed 7 --aplicar           # reproducible

Por defecto NO escribe nada. `--aplicar` actualiza Alumnos.js; `--cargar` además inserta en MongoDB.
Después de aplicar conviene validar: py "script/Validaciones.py".
"""

import argparse
import random
import sys
from collections import defaultdict
from datetime import date, timedelta

import Comun as C
import GenerarInscripciones as G

DIRECCIONES = {
    "Bob Esponja": "Fondo de Bikini",
    "Marvel": "Nueva York",
    "DC": "Metrópolis",
}
DOMINIO_CORREO = "gmail.com"


class Generador:
    def __init__(self, args):
        self.rnd = random.Random(args.seed)
        self.args = args
        self.alumnos, self.pre, self.post = C.leer_coleccion("students")
        docentes = C.leer_coleccion("teachers")[0]
        funcionarios = C.leer_coleccion("staff")[0]
        self.ruts_usados = ({a["rut"] for a in self.alumnos} | {d["rut"] for d in docentes}
                            | {f["rut"] for f in funcionarios})
        ofertas, self.pre_o, self.post_o = C.leer_coleccion("offerings")
        self.ofertas = {o["id_oferta"]: o for o in ofertas}
        self.ofertas_nuevas = []
        self.carga_docentes = defaultdict(int)
        for o in self.ofertas.values():
            for r in o["rut_docentes"]:
                self.carga_docentes[r] += 1
        self.docentes_por_departamento = defaultdict(list)
        for d in docentes:
            self.docentes_por_departamento[d["datos_academicos"]["departamento"]].append(d["rut"])
        self.inscripciones, self.pre_i, self.post_i = C.leer_coleccion("enrollments")
        self.nombres_usados = {a["datos_personales"]["nombre"] for a in self.alumnos}
        self.cursos = C.leer_coleccion("courses")[0]
        self.carreras = {c["codigo_carrera"]: c for c in C.leer_coleccion("programs")[0]}
        self.becas = C.catalogo("becas")
        self.fraternidades = C.catalogo("fraternidades")
        self.deportes = C.catalogo("deportes")
        self.generos = C.catalogo("generos")
        pool = [f["rut"].strip() for f in C.leer_csv(C.RAIZ / "rut.csv")]
        self.ruts_libres = [r for r in dict.fromkeys(pool) if r not in self.ruts_usados and C.rut_valido(r)]
        nombres = C.leer_csv(C.DIR_CATALOGOS / "nombres_alumnos.csv")
        if args.franquicia:
            nombres = [n for n in nombres if n["franquicia"].lower() == args.franquicia.lower()]
            if not nombres:
                sys.exit(f"No hay nombres de la franquicia '{args.franquicia}'. "
                         f"Disponibles: {sorted({n['franquicia'] for n in C.leer_csv(C.DIR_CATALOGOS / 'nombres_alumnos.csv')})}")
        self.nombres_libres = [n for n in nombres if n["nombre"] not in self.nombres_usados]
        self.rnd.shuffle(self.nombres_libres)

    def asegurar_oferta(self, codigo, anio, semestre):
        """Devuelve una oferta existente para el curso y período, o crea una nueva con docente."""
        existentes = [o for o in self.ofertas.values()
                      if o["codigo_curso"] == codigo and o["anio"] == anio and o["semestre"] == semestre]
        if existentes:
            return self.rnd.choice(existentes)
        # Crea la oferta asignando al docente del departamento con menos carga.
        prefijo = codigo[:3]
        candidatos = self.docentes_por_departamento.get(prefijo, [])
        rut_docente = min(candidatos, key=lambda r: self.carga_docentes[r]) if candidatos else None
        seccion = self.rnd.randint(1, 3)
        oferta = {
            "id_oferta": f"{codigo}-{anio}-{semestre}-{seccion}",
            "codigo_curso": codigo,
            "anio": anio,
            "semestre": semestre,
            "seccion": seccion,
            "rut_docentes": [rut_docente] if rut_docente else [],
            "modalidad": self.rnd.choice(C.catalogo("modalidades")),
            "evaluacion": self.rnd.choice(C.ESQUEMAS),
            "horarios": [],
        }
        self.ofertas[oferta["id_oferta"]] = oferta
        self.ofertas_nuevas.append(oferta)
        if rut_docente:
            self.carga_docentes[rut_docente] += 1
        return oferta

    def generar_cursos(self, codigo_carrera, anio_ingreso, semestres):
        """Cursos según la malla de la carrera (colección programs), semestre a semestre.

        Los cupos IDIOMA-n se reemplazan por el idioma que elige el alumno y los ELECTIVO por
        cursos con electivo = "si" que no estén en su malla. Un curso solo se reprueba si ningún
        curso posterior del alumno depende de él (pre_requisito).
        """
        malla = self.carreras[codigo_carrera]["malla"]
        idiomas = G.elegir_idiomas(self.rnd, codigo_carrera)
        en_malla = {c for s in malla for c in s["cursos"]}
        electivos = [c["codigo_curso"] for c in self.cursos
                     if c.get("electivo") == "si" and c["codigo_curso"] not in en_malla
                     and c["departamento"] not in C.DEPARTAMENTOS_IDIOMA]
        dependientes = defaultdict(set)
        for c in self.cursos:
            for p in c.get("pre_requisito") or []:
                dependientes[p].add(c["codigo_curso"])
        plan = []
        for s in malla[:semestres]:
            codigos = []
            for codigo in s["cursos"]:
                if codigo.startswith("IDIOMA-"):
                    codigo = idiomas[int(codigo.split("-")[1])]
                elif codigo == "ELECTIVO":
                    codigo = self.rnd.choice([e for e in electivos if e not in codigos])
                codigos.append(codigo)
            plan.append((s["semestre"], codigos))
        cursos = []
        for i, (n, codigos) in enumerate(plan):
            posteriores = {c for _, cs in plan[i + 1:] for c in cs}
            for codigo in codigos:
                if n == semestres:
                    estado = "Cursando"
                elif not (dependientes[codigo] & posteriores) and self.rnd.random() < 0.1:
                    estado = "Reprobado"
                else:
                    estado = "Aprobado"
                anio = anio_ingreso + (n - 1) // 2
                semestre = (n - 1) % 2 + 1
                oferta = self.asegurar_oferta(codigo, anio, semestre)
                seccion = oferta["seccion"]
                esquema = oferta["evaluacion"]
                notas = C.generar_notas(esquema, estado, self.rnd)
                promedio = C.promedio_ponderado(notas, esquema)[0]
                cursos.append({
                    "codigo_curso": codigo,
                    "anio": anio,
                    "semestre": semestre,
                    "seccion": seccion,
                    "estado": estado,
                    "notas": notas,
                    "promedio": promedio,
                })
        return cursos

    def generar(self):
        a = self.args
        if not self.ruts_libres:
            sys.exit("No quedan RUTs libres en rut.csv.")
        if not self.nombres_libres:
            sys.exit("No quedan nombres libres en Catalogos/nombres_alumnos.csv (agrega más o cambia de franquicia).")
        if a.carrera and a.carrera not in self.carreras:
            sys.exit(f"Carrera '{a.carrera}' no existe. Disponibles: {sorted(self.carreras)}")

        persona = self.nombres_libres.pop(0)
        nombre = persona["nombre"]
        rut = self.ruts_libres.pop(0)
        codigo_carrera = a.carrera or self.rnd.choice(sorted(self.carreras))
        anio_ingreso = a.anio_ingreso or self.rnd.randint(2020, 2022)
        semestres = a.semestres
        cursos = self.generar_cursos(codigo_carrera, anio_ingreso, semestres)
        creditos = {c["codigo_curso"]: c["creditos"] for c in self.cursos}
        aprobados = sum(creditos[c["codigo_curso"]] for c in cursos if c["estado"] == "Aprobado")

        beca = self.rnd.choice(self.becas + [None]) if self.rnd.random() < 0.7 else None
        porcentaje_beca = round(self.rnd.uniform(0.3, 0.9), 1) if beca else 0
        nacimiento = date(anio_ingreso - 18, 1, 1) + timedelta(days=self.rnd.randint(0, 364))
        deportes = []
        for nombre_deporte in self.rnd.sample(self.deportes, self.rnd.randint(0, 2)):
            periodos = [f"{anio_ingreso}-{s}" for s in range(1, semestres + 1)]
            deportes.append({"nombre": nombre_deporte, "periodos": periodos})

        alumno = {
            "rut": rut,
            "datos_personales": {
                "nombre": nombre,
                "fecha_nacimiento": C.ISODate(nacimiento.isoformat()),
                "genero": self.rnd.choice(self.generos),
                "direccion": f"{DIRECCIONES.get(persona['franquicia'], 'Fondo de Bikini')}",
                "correo": f"{C.slug(nombre)}@{DOMINIO_CORREO}",
                "telefono": f"9{self.rnd.randint(10000000, 99999999)}",
            },
            "datos_academicos": {
                "codigo_carrera": codigo_carrera,
                "anio_ingreso": anio_ingreso,
                "estado": "Alumno Activo",
                "pga": C.calcular_pga(cursos, creditos),
                "cambios_carrera": None,
                "cambios_universidad": None,
                "asignaturas_convalidadas": None,
                "creditos_aprobados": aprobados,
                "becas": beca,
            },
            "financiamiento": {
                "porcentaje_beca": porcentaje_beca,
                "porcentaje_pago_directo": round(1 - porcentaje_beca, 1),
                "cuotas_impagas": 0,
            },
            "datos_extracurriculares": {
                "deportes": deportes or None,
                "fraternidad": self.rnd.choice(self.fraternidades) if self.rnd.random() < 0.6 else None,
            },
            "cursos": cursos,  # se convierte en inscripciones en main(), no queda embebido
        }
        assert C.rut_valido(rut) and rut not in self.ruts_usados
        return alumno


def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--n", type=int, default=1, help="Cantidad de alumnos a generar. Por defecto: 1.")
    ap.add_argument("--carrera", help="Código de carrera (INF, BIO, ...). Por defecto: aleatoria.")
    ap.add_argument("--anio-ingreso", type=int, help="Año de ingreso. Por defecto: aleatorio 2020-2022.")
    ap.add_argument("--semestres", type=int, default=2, help="Semestres cursados. Por defecto: 2.")
    ap.add_argument("--franquicia", help="Filtra los nombres por franquicia (Bob Esponja, Marvel, DC).")
    ap.add_argument("--seed", type=int, help="Semilla aleatoria, para reproducir el mismo resultado.")
    ap.add_argument("--aplicar", action="store_true", help="Escribe los alumnos en Alumnos.js.")
    ap.add_argument("--cargar", action="store_true", help="Además inserta los alumnos en MongoDB (requiere --aplicar).")
    C.agregar_args_db(ap)
    args = ap.parse_args()

    gen = Generador(args)
    nuevos = [gen.generar() for _ in range(args.n)]
    inscripciones_nuevas = []
    for a in nuevos:
        for c in a.pop("cursos"):
            inscripciones_nuevas.append({
                "rut_alumno": a["rut"],
                "id_oferta": f"{c['codigo_curso']}-{c['anio']}-{c['semestre']}-{c['seccion']}",
                "notas": c["notas"],
                "promedio": c["promedio"],
                "estado": c["estado"],
            })
    for a in nuevos:
        p, da = a["datos_personales"], a["datos_academicos"]
        n_cursos = sum(1 for i in inscripciones_nuevas if i["rut_alumno"] == a["rut"])
        print(f"\n{p['nombre']} ({a['rut']}) - {gen.carreras[da['codigo_carrera']]['nombre']} {da['anio_ingreso']}, "
              f"{n_cursos} inscripciones, {da['creditos_aprobados']} créditos aprobados")
        print(C.serializar(a, 1))

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar para guardar en Alumnos.js.")
        return

    C.escribir_coleccion("students", gen.alumnos + nuevos, gen.pre, gen.post,
                  lambda d: d["datos_personales"]["nombre"])
    C.escribir_coleccion("enrollments", gen.inscripciones + inscripciones_nuevas,
                  gen.pre_i, gen.post_i, lambda i: f"{i['rut_alumno']} - {i['id_oferta']}")
    if gen.ofertas_nuevas:
        C.escribir_coleccion("offerings", list(gen.ofertas.values()), gen.pre_o, gen.post_o,
                      lambda o: o["id_oferta"])
    print(f"\nAlumnos.js actualizado: {len(gen.alumnos) + len(nuevos)} alumnos.")
    print(f"Inscripciones.js actualizado: {len(gen.inscripciones) + len(inscripciones_nuevas)} inscripciones.")

    if args.cargar:
        db = C.conectar(args.db, args.uri)
        C.insertar(db, "students", nuevos)
        C.insertar(db, "enrollments", inscripciones_nuevas)
        C.insertar(db, "offerings", gen.ofertas_nuevas)
        print(f"{args.db}.students: {len(nuevos)} alumnos insertados.")
        print(f"{args.db}.enrollments: {len(inscripciones_nuevas)} inscripciones insertadas.")


if __name__ == "__main__":
    main()
