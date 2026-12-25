"""
Regenera `offerings` y `enrollments` de los alumnos según la malla de su carrera.

Para cada alumno conserva sus períodos actuales (cuántos semestres lleva) y le asigna, en cada
semestre k, los cursos del semestre k de su malla:
  - los cursos obligatorios de la malla (incluidos los laboratorios);
  - el curso de idioma que corresponde al cupo `IDIOMA-k`. Cada alumno elige una opción:
      A) un idioma en los 6 niveles (semestres 1-6), o
      B) dos idiomas de 3 niveles (idioma_1 en los semestres 1-3, idioma_2 en los semestres 4-6).
    Los alumnos de PIN (Pedagogía en Inglés) no eligen inglés;
  - los cupos `ELECTIVO` (solo 5° año) con cursos `electivo = "si"` que no estén en su malla.
Los cursos de períodos anteriores salen Aprobado (con una pequeña probabilidad de Reprobado si
ningún curso posterior depende de ellos) y los del último período quedan Cursando.

Las ofertas que ya existían (mismo id) se conservan; las nuevas reciben docente del departamento
(o de la facultad), modalidad y un esquema de evaluación.

Uso:
  py "script/GenerarInscripciones.py"                      # simulación
  py "script/GenerarInscripciones.py" --aplicar [--seed N]  # reescribe Ofertas.js, Inscripciones.js
Después: py "script/RecalcularPromedios.py" --aplicar  (recalcula pga y créditos aprobados)
"""

import argparse
import random
from collections import Counter, defaultdict

import Comun as C

IDIOMAS = ["CHI", "ENG", "FRA", "GER", "ITA", "JAP"]
PROB_REPROBAR = 0.07
PROB_OPCION_A = 0.6


def periodos_de(alumno, inscripciones_alumno, ofertas):
    """Períodos (anio, semestre) que cursa hoy el alumno, en orden."""
    return sorted({(ofertas[i["id_oferta"]]["anio"], ofertas[i["id_oferta"]]["semestre"])
                   for i in inscripciones_alumno})


def elegir_idiomas(rnd, carrera):
    """Devuelve {semestre: codigo_curso} para los semestres 1-6."""
    disponibles = [d for d in IDIOMAS if not (carrera == "PIN" and d == "ENG")]
    if rnd.random() < PROB_OPCION_A:
        idioma = rnd.choice(disponibles)
        return {s: f"{idioma}{100 + s - 1}" for s in range(1, 7)}
    uno, dos = rnd.sample(disponibles, 2)
    plan = {s: f"{uno}{100 + s - 1}" for s in range(1, 4)}
    plan.update({s: f"{dos}{100 + s - 4}" for s in range(4, 7)})
    return plan


def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true")
    ap.add_argument("--seed", type=int, default=2024)
    args = ap.parse_args()
    rnd = random.Random(args.seed)

    alumnos = C.leer_coleccion("students")[0]
    docentes = C.leer_coleccion("teachers")[0]
    cursos = {c["codigo_curso"]: c for c in C.leer_coleccion("courses")[0]}
    mallas = {p["codigo_carrera"]: p for p in C.leer_coleccion("programs")[0]}
    depto_facultad = {d["codigo_departamento"]: d["facultad"] for d in C.leer_coleccion("departments")[0]}
    ofertas_viejas = {o["id_oferta"]: o for o in C.leer_coleccion("offerings")[0]}
    inscr_viejas, pre_i, suf_i = C.leer_coleccion("enrollments")
    _, pre_o, suf_o = C.leer_coleccion("offerings")

    por_alumno = defaultdict(list)
    for i in inscr_viejas:
        por_alumno[i["rut_alumno"]].append(i)

    docentes_por_depto = defaultdict(list)
    docentes_por_facultad = defaultdict(list)
    for d in docentes:
        dep = d["datos_academicos"]["departamento"]
        docentes_por_depto[dep].append(d["rut"])
        docentes_por_facultad[depto_facultad[dep]].append(d["rut"])
    todos = [d["rut"] for d in docentes]
    modalidades = C.catalogo("modalidades")

    def docente_para(codigo):
        dep = cursos[codigo]["departamento"]
        pool = (docentes_por_depto.get(dep) or docentes_por_facultad.get(depto_facultad[dep]) or todos)
        return rnd.choice(pool)

    # plan de cada alumno
    plan = []  # (alumno, [(anio, semestre, [codigos])])
    dependientes = defaultdict(set)
    for c in cursos.values():
        for p in c.get("pre_requisito") or []:
            dependientes[p].add(c["codigo_curso"])

    sin_plan = 0
    for a in alumnos:
        carrera = a["datos_academicos"]["codigo_carrera"]
        periodos = periodos_de(a, por_alumno[a["rut"]], ofertas_viejas)
        if not periodos:
            sin_plan += 1
            continue
        idiomas = elegir_idiomas(rnd, carrera)
        malla = mallas[carrera]["malla"]
        semestres = []
        for k, (anio, sem) in enumerate(periodos, 1):
            codigos = []
            for cod in malla[k - 1]["cursos"]:
                if cod.startswith("IDIOMA-"):
                    codigos.append(idiomas[int(cod.split("-")[1])])
                elif cod == "ELECTIVO":
                    continue
                else:
                    codigos.append(cod)
            semestres.append((anio, sem, codigos))
        plan.append((a, semestres))

    ofertas = {}
    inscripciones = []
    for a, semestres in plan:
        tomados_despues = [set(cs) for _, _, cs in semestres]
        for k, (anio, sem, codigos) in enumerate(semestres):
            es_ultimo = k == len(semestres) - 1
            posteriores = set().union(*tomados_despues[k + 1:]) if k + 1 < len(semestres) else set()
            for cod in codigos:
                seccion = rnd.randint(1, 3)
                oid = f"{cod}-{anio}-{sem}-{seccion}"
                if oid not in ofertas:
                    vieja = ofertas_viejas.get(oid)
                    ofertas[oid] = vieja if vieja else {
                        "id_oferta": oid, "codigo_curso": cod, "anio": anio, "semestre": sem,
                        "seccion": seccion, "rut_docentes": [docente_para(cod)],
                        "modalidad": rnd.choice(modalidades),
                        "evaluacion": rnd.choice(C.ESQUEMAS), "horarios": []}
                oferta = ofertas[oid]
                if es_ultimo:
                    estado = "Cursando"
                elif not (dependientes[cod] & posteriores) and rnd.random() < PROB_REPROBAR:
                    estado = "Reprobado"
                else:
                    estado = "Aprobado"
                notas = C.generar_notas(oferta["evaluacion"], estado, rnd)
                promedio, completo = C.promedio_ponderado(notas, oferta["evaluacion"])
                inscripciones.append({"rut_alumno": a["rut"], "id_oferta": oid, "notas": notas,
                                      "promedio": promedio,
                                      "estado": C.estado_desde_notas(promedio, completo)})

    usados = Counter(c.split("-")[0] for c in ofertas)
    print(f"Alumnos con plan: {len(plan)} (sin períodos: {sin_plan})")
    print(f"Ofertas: {len(ofertas)} (reutilizadas: {sum(1 for o in ofertas if o in ofertas_viejas)})")
    print(f"Inscripciones: {len(inscripciones)} | por estado: {dict(Counter(i['estado'] for i in inscripciones))}")
    print(f"Cursos distintos dictados: {len(usados)}")
    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar.")
        return

    ordenadas = sorted(ofertas.values(), key=lambda o: (o["anio"], o["semestre"], o["codigo_curso"], o["seccion"]))
    C.escribir_js(C.ruta_js("offerings"), ordenadas, pre_o, suf_o, lambda o: o["id_oferta"])
    C.escribir_js(C.ruta_js("enrollments"), inscripciones, pre_i, suf_i,
                  lambda i: f"{i['rut_alumno']} - {i['id_oferta']}")
    print("\nOfertas.js e Inscripciones.js reescritos. Ejecuta RecalcularPromedios.py --aplicar.")


if __name__ == "__main__":
    main()
