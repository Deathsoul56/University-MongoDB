"""
Refactoriza el modelo creando las colecciones `departamentos` y `carreras`, y deja las demás
colecciones referenciando por código (ver Documentacion/ESTANDARES.md).

Qué hace:
  - Crea `Base Datos/Departamentos.js` (30 departamentos, con su facultad embebida).
  - Crea `Base Datos/Carreras.js` con la malla por semestre, derivada de las mallas de
    `Documentacion/Universidad.tex`. MEC y PEF no tienen malla en el .tex: se generan por orden de código.
  - `courses`: {codigo, nombre, departamento, creditos}; la facultad se obtiene por $lookup.
  - `students`: datos_academicos conserva solo `codigo_carrera` (se elimina `carrera`).
  - `docentes`: datos_academicos.departamento pasa a ser el código del departamento.

Uso:
  py "script/RefactorEntidades.py"            # simulación, solo reporte
  py "script/RefactorEntidades.py" --aplicar  # escribe los .js

Después: actualizar CargarDatos/Validaciones y cargar la base.
"""

import argparse
import re
import sys
import unicodedata
from collections import defaultdict

import Comun as C

TEX_A_CODIGO = {
    "Astronomía": "AST", "Matemáticas": "MAT", "Biología": "BIO", "Química": "QUI", "Física": "FIS",
    "Ingeniería Civil Informática": "INF", "Ingeniería Civil Industrial": "IND",
    "Ingeniería Civil": "ICV", "Ingeniería Comercial": "FEN", "Ingeniería Civil Electrónica": "IEL",
    "Pedagogía en Inglés": "PIN", "Pedagogía en Lenguaje": "PEL", "Pedagogía en Matemáticas": "PEM",
    "Teatro": "ATE", "Artes Visuales": "AVI", "Artes Literarias": "ALI",
}
NOMBRES_EXTRA = {"MAT": "Licenciatura en Matemáticas", "PEL": "Pedagogía en Lenguaje"}
GENERAR_MALLA = ["MEC", "PEF"]  # carreras sin malla en el .tex
ALIAS = {
    "introduccion a la quimica": "QUI100",
    "introduccion a las artes visuales": "AVI100",
}
POR_CARRERA = {("orientacion educacional", "PIN"): "PIN119", ("orientacion educacional", "PEL"): "PEL119"}


def clave(s):
    s = unicodedata.normalize("NFD", str(s)).encode("ascii", "ignore").decode().lower()
    return " ".join(s.split())


def construir_departamentos(cursos):
    vistos = {}
    for c in cursos:
        prefijo = re.match(r"[A-Za-z]+", c["codigo"]).group()
        if prefijo in vistos and vistos[prefijo] != (c["departamento"], c["facultad"]):
            raise ValueError(f"Prefijo {prefijo} con dos departamentos")
        vistos[prefijo] = (c["departamento"], c["facultad"])
    return [{"codigo": p, "nombre": d, "facultad": f} for p, (d, f) in sorted(vistos.items())]


def mallas_desde_tex(cursos, rep):
    por_nombre = defaultdict(list)
    for c in cursos:
        por_nombre[clave(c["nombre"])].append(c["codigo"])
    tex = (C.RAIZ / "Documentacion" / "Universidad.tex").read_text(encoding="utf-8")
    bloque = tex[tex.index(r"\section{Carreras Universitarias}"):tex.index(r"\section{Tablas de la Base de Datos}")]
    partes = re.split(r"\\subsection\{([^}]+)\}", bloque)
    mallas = {}
    for i in range(1, len(partes), 2):
        titulo, cuerpo = partes[i], partes[i + 1]
        if titulo not in TEX_A_CODIGO:
            continue
        codigo_carrera = TEX_A_CODIGO[titulo]
        malla = []
        semestres = [(n, re.findall(r"\\item\s+(.+)", items))
                     for n, items in re.findall(r"\\textbf\{Semestre (\d+)\}(.*?)\\end\{itemize\}", cuerpo, re.S)]
        # Formato alternativo: \semestrebox{N}{Curso A\\ Curso B\\ ...}
        for n, items in re.findall(r"\\semestrebox\{(\d+)\}\{(.*?)\}", cuerpo, re.S):
            semestres.append((n, items.split(r"\\")))
        for n, nombres in semestres:
            codigos = []
            for nom in nombres:
                nom = nom.strip()
                if nom.lower() in ("idioma", "idiomas"):
                    continue
                cand = por_nombre.get(clave(nom), [])
                if len(cand) == 1:
                    codigos.append(cand[0])
                elif clave(nom) in ALIAS:
                    codigos.append(ALIAS[clave(nom)])
                    rep.append(f"{codigo_carrera} S{n}: '{nom}' -> {ALIAS[clave(nom)]} (alias)")
                elif (clave(nom), codigo_carrera) in POR_CARRERA:
                    codigos.append(POR_CARRERA[(clave(nom), codigo_carrera)])
                    rep.append(f"{codigo_carrera} S{n}: '{nom}' -> {POR_CARRERA[(clave(nom), codigo_carrera)]}")
                else:
                    rep.append(f"PENDIENTE {codigo_carrera} S{n}: '{nom}' no existe en el catálogo "
                               f"(cursos de titulación aún sin código); se omite de la malla")
            malla.append({"semestre": int(n), "cursos": codigos})
        mallas[codigo_carrera] = sorted(malla, key=lambda s: s["semestre"])
    return mallas


def malla_generada(codigo_carrera, cursos, semestres=6, por_semestre=6):
    prefijos = (codigo_carrera, "CBC", "CIC", "ENG")
    disponibles = [c["codigo"] for c in cursos if re.match(r"[A-Za-z]+", c["codigo"]).group() in prefijos]
    return [{"semestre": i + 1, "cursos": disponibles[i * por_semestre:(i + 1) * por_semestre]}
            for i in range(semestres)]


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true")
    args = ap.parse_args()
    rep = []

    cursos, pre_c, post_c = C.leer_js(C.DIR_JS / "Cursos.js")
    alumnos, pre_a, post_a = C.leer_js(C.DIR_JS / "Alumnos.js")
    docentes, pre_d, post_d = C.leer_js(C.DIR_JS / "Docentes.js")

    departamentos = construir_departamentos(cursos)
    mallas = mallas_desde_tex(cursos, rep)
    nombres = {f["codigo"]: f["valor"] for f in C.leer_csv(C.DIR_CATALOGOS / "carreras.csv")}
    nombres.update(NOMBRES_EXTRA)
    nombres["PIN"] = "Pedagogía en Inglés"
    codigos_cursos = {c["codigo"] for c in cursos}

    carreras = []
    for codigo in sorted(set(nombres) | set(mallas) | set(GENERAR_MALLA)):
        if codigo in mallas:
            malla, fuente = mallas[codigo], "Universidad.tex"
        else:
            malla, fuente = malla_generada(codigo, cursos), "generada"
            rep.append(f"{codigo}: malla generada por orden de código (no estaba en el .tex)")
        dept = departamentos_por_codigo = next((d["codigo"] for d in departamentos if d["codigo"] == codigo), codigo)
        carreras.append({
            "codigo": codigo,
            "nombre": nombres[codigo],
            "departamento": dept,
            "duracion_semestres": len(malla),
            "creditos_totales": sum(next(c["creditos"] for c in cursos if c["codigo"] == cod)
                                    for s in malla for cod in s["cursos"] if cod in codigos_cursos),
            "malla": malla,
            "fuente_malla": fuente,
        })
    for carrera in carreras:
        for s in carrera["malla"]:
            for cod in s["cursos"]:
                if cod not in codigos_cursos:
                    rep.append(f"ERROR {carrera['codigo']} S{s['semestre']}: curso inexistente {cod}")

    cursos_nuevos = [{"codigo": c["codigo"], "nombre": c["nombre"],
                      "departamento": re.match(r"[A-Za-z]+", c["codigo"]).group(),
                      "creditos": c["creditos"]} for c in cursos]

    for a in alumnos:
        a["datos_academicos"].pop("carrera", None)

    for d in docentes:
        primer_curso = d["cursos"][0]["codigo"] if d["cursos"] else None
        nuevo = re.match(r"[A-Za-z]+", primer_curso).group() if primer_curso else d["datos_academicos"]["departamento"]
        rep.append(f"docente {d['datos_personales']['nombre']}: departamento "
                   f"'{d['datos_academicos']['departamento']}' -> '{nuevo}'")
        d["datos_academicos"]["departamento"] = nuevo

    print(f"Departamentos: {len(departamentos)} | Carreras: {len(carreras)}")
    for c in carreras:
        print(f"  {c['codigo']:4s} {c['nombre']:35s} {c['duracion_semestres']} sem, "
              f"{sum(len(s['cursos']) for s in c['malla'])} cursos, {c['creditos_totales']} cred ({c['fuente_malla']})")
    print("\n".join(rep))
    errores = [r for r in rep if r.startswith("ERROR")]
    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar.")
        return
    if errores:
        sys.exit(f"Hay {len(errores)} errores; no se aplica.")

    pre = "show dbs\n\nuse university\n\nshow collections\n\ndb.{col}.insertMany("
    post = ")\n"
    C.escribir_js(C.DIR_JS / "Departamentos.js", departamentos, pre.format(col="departamentos"), post,
                  lambda d: d["nombre"])
    C.escribir_js(C.DIR_JS / "Carreras.js", carreras, pre.format(col="carreras"), post,
                  lambda d: d["nombre"])
    C.escribir_js(C.DIR_JS / "Cursos.js", cursos_nuevos, pre_c, post_c)
    C.escribir_js(C.DIR_JS / "Alumnos.js", alumnos, pre_a, post_a, lambda d: d["datos_personales"]["nombre"])
    C.escribir_js(C.DIR_JS / "Docentes.js", docentes, pre_d, post_d, lambda d: d["datos_personales"]["nombre"])
    print("\nArchivos escritos: Departamentos.js, Carreras.js, Cursos.js, Alumnos.js, Docentes.js")


if __name__ == "__main__":
    main()
