"""
Regenera las mallas curriculares de `Documentacion/Universidad.tex` a partir de la colección
`programs` (`Base Datos/Carreras.js`), que es la fuente de verdad.

Reemplaza el contenido de la sección "Carreras Universitarias" con el formato visual
`mallasection` + `semestrebox` (5 filas x 2 columnas, 10 semestres); los cupos de idioma y electivo
aparecen como "Idioma" y "Electivo". Conserva el resto del documento, incluido el "Catálogo de Idiomas".

Uso:
  py "script/GenerarMallasTex.py"            # simulación: informa qué haría
  py "script/GenerarMallasTex.py" --aplicar  # reescribe Universidad.tex
"""

import argparse

import Comun as C

TITULOS = {
    "AST": "Astronomía", "MAT": "Matemáticas", "BIO": "Biología", "QUI": "Química", "FIS": "Física",
    "INF": "Ingeniería Civil Informática", "IND": "Ingeniería Civil Industrial",
    "ICV": "Ingeniería Civil", "FEN": "Ingeniería Comercial", "IEL": "Ingeniería Civil Electrónica",
    "MEC": "Ingeniería Civil Mecánica", "PIN": "Pedagogía en Inglés", "PEL": "Pedagogía en Lenguaje",
    "PEM": "Pedagogía en Matemáticas", "PEF": "Pedagogía en Educación Física", "ATE": "Teatro",
    "AVI": "Artes Visuales", "ALI": "Artes Literarias", "AMU": "Artes Musicales",
}
ORDEN = ["AST", "MAT", "BIO", "QUI", "FIS", "INF", "IND", "ICV", "FEN", "IEL", "MEC",
         "PIN", "PEL", "PEM", "PEF", "ATE", "AVI", "ALI", "AMU"]


def escapar(nombre):
    """Escapa los caracteres que rompen LaTeX dentro del tabular."""
    for a, b in (("&", r"\&"), ("%", r"\%"), ("#", r"\#"), ("$", r"\$"), ("_", r"\_")):
        nombre = nombre.replace(a, b)
    return nombre


def nombre_curso(codigo, nombres_cursos):
    """Los cupos de la malla (IDIOMA-n, ELECTIVO) se muestran con su nombre genérico."""
    if codigo.startswith("IDIOMA-"):
        return "Idioma"
    if codigo == "ELECTIVO":
        return "Electivo"
    return nombres_cursos[codigo]


def semestrebox(semestre, nombres):
    texto = r"\\".join(escapar(n) for n in nombres)
    return f"\\semestrebox{{{semestre}}}{{{texto}}}"


def generar_seccion(carreras, nombres_cursos):
    por_codigo = {c["codigo_carrera"]: c for c in carreras}
    partes = ["%============================================",
              "\\section{Carreras Universitarias}",
              "%============================================\n"]
    for codigo in ORDEN:
        if codigo not in por_codigo:
            continue
        ca = por_codigo[codigo]
        partes.append(f"%--------------------------------------------")
        partes.append(f"\\subsection{{{TITULOS[codigo]}}}")
        partes.append("%--------------------------------------------\n")
        partes.append("\\begin{mallasection}")
        partes.append("\\renewcommand{\\arraystretch}{1.0}")
        partes.append("\\begin{tabular}{@{}p{0.48\\linewidth}@{\\hspace{0.04\\linewidth}}p{0.48\\linewidth}@{}}")
        for i in range(0, 10, 2):
            s1, s2 = ca["malla"][i], ca["malla"][i + 1]
            n1 = [nombre_curso(c, nombres_cursos) for c in s1["cursos"]]
            n2 = [nombre_curso(c, nombres_cursos) for c in s2["cursos"]]
            fin = "" if i == 8 else " \\\\[2mm]"
            partes.append(f"    {semestrebox(s1['semestre'], n1)} &")
            partes.append(f"    {semestrebox(s2['semestre'], n2)}{fin}")
        partes.append("\\end{tabular}")
        partes.append("\\end{mallasection}\n")
    return "\n".join(partes)


def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true")
    args = ap.parse_args()

    carreras = C.leer_coleccion("programs")[0]
    nombres = {c["codigo_curso"]: c["nombre"] for c in C.leer_coleccion("courses")[0]}
    ruta = C.RAIZ / "Documentacion" / "Universidad.tex"
    tex = ruta.read_text(encoding="utf-8")

    inicio = tex.index("\\section{Carreras Universitarias}")
    inicio = tex.rfind("%============================================", 0, inicio)
    fin = tex.index("\\section{Tablas de la Base de Datos}")
    fin = tex.rfind("%============================================", 0, fin)
    if fin == -1:
        fin = tex.index("\\section{Tablas de la Base de Datos}")
    # Conserva el Catálogo de Idiomas, que está al final de la sección de carreras.
    cola = ""
    marca = "\\subsection{Catálogo de Idiomas}"
    if marca in tex[inicio:fin]:
        cola = tex[inicio:fin][tex[inicio:fin].index(marca):]

    seccion = generar_seccion(carreras, nombres)
    print(f"Sección generada para {len(ORDEN)} carreras, 10 semestres cada una.")
    print(f"Se conserva el Catálogo de Idiomas: {'sí' if cola else 'no'}")

    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar.")
        return
    ruta.write_text(tex[:inicio] + seccion + "\n" + cola + tex[fin:], encoding="utf-8")
    print("Universidad.tex actualizado.")


if __name__ == "__main__":
    main()
