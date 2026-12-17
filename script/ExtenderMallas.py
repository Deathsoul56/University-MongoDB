"""
Extiende las mallas de la colección `carreras` a 10 semestres (5 años).

Conserva los semestres existentes y agrega los que faltan hasta llegar a 10, con 6 cursos
por semestre, priorizando:
  1. Cursos del propio departamento que aún no están en la malla (orden de código).
  2. Tronco común (CBC, CIC, ENG).
  3. Otros cursos de la misma facultad (como electivos).
  4. Cualquier otro curso del catálogo.
Además deja `CIC102 Práctica Profesional` en el semestre 9, si no estaba ya en la malla.

Uso:
  py "script/ExtenderMallas.py"            # simulación
  py "script/ExtenderMallas.py" --aplicar  # reescribe Carreras.js

Después conviene regenerar las mallas del LaTeX con GenerarMallasTex.py y validar.
"""

import argparse
import sys

import Comun as C

SEMESTRES_OBJETIVO = 10
POR_SEMESTRE = 6
COMUNES = ("CBC", "CIC", "ENG")


def depurar(malla):
    """Quita cursos repetidos entre semestres (se queda con la primera aparición)
    y deja CIC102 Práctica Profesional solo en el semestre 9."""
    vistos = set()
    for s in malla:
        limpios = []
        for c in s["cursos"]:
            if c in vistos:
                continue
            vistos.add(c)
            limpios.append(c)
        s["cursos"] = limpios
    for s in malla:
        if s["semestre"] != 9:
            s["cursos"] = [c for c in s["cursos"] if c != "CIC102"]
        elif "CIC102" not in s["cursos"]:
            s["cursos"].append("CIC102")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true")
    args = ap.parse_args()

    carreras, pre, post = C.leer_js(C.DIR_JS / "Carreras.js")
    cursos = C.leer_js(C.DIR_JS / "Cursos.js")[0]
    departamentos = {d["codigo_departamento"]: d for d in C.leer_js(C.DIR_JS / "Departamentos.js")[0]}
    creditos = {c["codigo_curso"]: c["creditos"] for c in cursos}
    por_codigo = {c["codigo_curso"]: c for c in cursos}

    for ca in carreras:
        if ca["duracion_semestres"] >= SEMESTRES_OBJETIVO:
            # Aunque ya esté en 10 semestres, limpia duplicados y recalcula créditos.
            depurar(ca["malla"])
            ca["creditos_totales"] = sum(creditos[c] for s in ca["malla"] for c in s["cursos"])
            print(f"{ca['codigo_carrera']}: ya tiene {ca['duracion_semestres']} semestres, se mantiene.")
            continue
        en_malla = {c for s in ca["malla"] for c in s["cursos"]}
        prefijo = ca["codigo_carrera"]
        facultad = departamentos[prefijo]["facultad"]

        def candidatos(filtro):
            return [c["codigo_curso"] for c in cursos if c["codigo_curso"] not in en_malla and filtro(c)]

        lista = (candidatos(lambda c: c["departamento"] == prefijo)
                 + candidatos(lambda c: c["departamento"] in COMUNES)
                 + candidatos(lambda c: departamentos[c["departamento"]]["facultad"] == facultad)
                 + candidatos(lambda c: True))

        malla = list(ca["malla"])
        i = 0
        for n in range(len(malla) + 1, SEMESTRES_OBJETIVO + 1):
            semestre = lista[i:i + POR_SEMESTRE]
            i += POR_SEMESTRE
            malla.append({"semestre": n, "cursos": semestre})
        # Sin cursos repetidos y práctica profesional solo en semestre 9.
        depurar(malla)
        ca["malla"] = malla
        ca["duracion_semestres"] = len(malla)
        ca["creditos_totales"] = sum(creditos[c] for s in malla for c in s["cursos"])
        ca["fuente_malla"] = ca.get("fuente_malla", "") + " + extension a 10 semestres"
        print(f"{ca['codigo_carrera']}: 10 semestres, {sum(len(s['cursos']) for s in malla)} cursos, "
              f"{ca['creditos_totales']} créditos.")

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar.")
        return
    C.escribir_js(C.DIR_JS / "Carreras.js", carreras, pre, post, lambda d: d["nombre"])
    print("\nCarreras.js actualizado.")


if __name__ == "__main__":
    main()
