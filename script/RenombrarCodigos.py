"""
Renombra los campos `codigo` para que indiquen la entidad, evitando el mismo nombre con
significados distintos entre colecciones:

  - courses.codigo            -> codigo_curso
  - departamentos.codigo      -> codigo_departamento
  - carreras.codigo           -> codigo_carrera
  - students.cursos[].codigo  -> codigo_curso
  - docentes.cursos[].codigo  -> codigo_curso
  - docentes.horarios[].codigo-> codigo_curso

Uso:
  py "script/RenombrarCodigos.py" --aplicar

Es una migración de una sola vez. Después hay que actualizar los scripts que leen esos campos.
"""

import sys

import Comun as C


def renombrar(obj, viejo, nuevo):
    if isinstance(obj, dict):
        return {(nuevo if k == viejo else k): renombrar(v, viejo, nuevo) for k, v in obj.items()}
    if isinstance(obj, list):
        return [renombrar(v, viejo, nuevo) for v in obj]
    return obj


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if "--aplicar" not in sys.argv:
        print("[SIMULACIÓN] Usa --aplicar para renombrar en los .js")
        return
    for archivo, nuevo in (("Cursos", "codigo_curso"), ("Departamentos", "codigo_departamento"),
                           ("Carreras", "codigo_carrera"), ("Alumnos", "codigo_curso"),
                           ("Docentes", "codigo_curso")):
        docs, pre, post = C.leer_js(C.DIR_JS / f"{archivo}.js")
        if archivo == "Alumnos":
            for a in docs:
                a["cursos"] = [renombrar(c, "codigo", nuevo) for c in a["cursos"]]
        elif archivo == "Docentes":
            for d in docs:
                d["cursos"] = [renombrar(c, "codigo", nuevo) for c in d["cursos"]]
                d["horarios"] = [renombrar(h, "codigo", nuevo) for h in (d.get("horarios") or [])]
        else:
            docs = [renombrar(d, "codigo", nuevo) for d in docs]
        C.escribir_js(C.DIR_JS / f"{archivo}.js", docs, pre, post,
                      lambda d: d.get("nombre") or d["datos_personales"]["nombre"])
        print(f"{archivo}.js: codigo -> {nuevo}")


if __name__ == "__main__":
    main()
