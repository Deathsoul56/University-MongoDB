"""
Escribe en la hoja `Facultades` de Universidad.xlsx los cursos de `Base Datos/Cursos.js`.

El Excel sigue siendo la fuente de verdad de los cursos: este script sirve para reflejar en él los
cursos que se crearon, renumeraron o eliminaron directamente en `Cursos.js` (por ejemplo, con
una migración). Edita el XML de la hoja, así que conserva gráficos, estilos y las demás hojas.

  - Cada bloque (departamento) se reescribe con los cursos de su departamento, en el orden de Cursos.js.
  - Los departamentos que no tienen bloque (ej. CBA) se agregan al final de la hoja.
  - Cierra el Excel antes de ejecutarlo (Windows bloquea el archivo mientras está abierto).

Uso:
  py "script/ActualizarExcelCursos.py"             # simulación
  py "script/ActualizarExcelCursos.py" --aplicar   # escribe Universidad.xlsx (deja una copia .bak)
"""

import argparse
import re
import shutil
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

import Comun as C

NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
XML_SPACE = "{http://www.w3.org/XML/1998/namespace}space"
HOJA = "xl/worksheets/sheet2.xml"
RUTA_EXCEL = C.RAIZ / "Documentacion" / "Universidad.xlsx"
PRIMERA_FILA = 6
COL_BASE = 66  # bloque BN:BO (Pedagogía / Matemáticas): de ahí se copian los estilos de un bloque nuevo
ET.register_namespace("", NS)


def q(tag):
    return f"{{{NS}}}{tag}"


def col_a_num(letras):
    n = 0
    for ch in letras:
        n = n * 26 + ord(ch) - 64
    return n


def num_a_col(n):
    s = ""
    while n:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s


def dividir(ref):
    m = re.fullmatch(r"([A-Z]+)(\d+)", ref)
    return col_a_num(m.group(1)), int(m.group(2))


class Hoja:
    def __init__(self, xml):
        self.raiz = ET.fromstring(xml)
        self.datos = self.raiz.find(q("sheetData"))
        self.filas = {int(r.get("r")): r for r in self.datos}

    def fila(self, n):
        if n not in self.filas:
            fila = ET.Element(q("row"), {"r": str(n)})
            self.filas[n] = fila
            self.datos.append(fila)
            self.datos[:] = sorted(self.datos, key=lambda r: int(r.get("r")))
        return self.filas[n]

    def celda(self, col, fila, crear=False):
        ref = f"{num_a_col(col)}{fila}"
        f = self.fila(fila) if crear else self.filas.get(fila)
        if f is None:
            return None
        for c in f:
            if c.get("r") == ref:
                return c
        if not crear:
            return None
        c = ET.Element(q("c"), {"r": ref})
        f.append(c)
        f[:] = sorted(f, key=lambda e: dividir(e.get("r"))[0])
        return c

    def texto(self, col, fila):
        c = self.celda(col, fila)
        if c is None:
            return None
        t = c.find(f"{q('is')}/{q('t')}")
        return t.text if t is not None else None

    def escribir(self, col, fila, valor, estilo):
        c = self.celda(col, fila, crear=True)
        for hijo in list(c):
            c.remove(hijo)
        c.attrib.pop("t", None)
        if estilo is not None:
            c.set("s", estilo)
        if valor is None:
            return
        c.set("t", "inlineStr")
        t = ET.SubElement(ET.SubElement(c, q("is")), q("t"))
        t.text = valor
        if valor != valor.strip():
            t.set(XML_SPACE, "preserve")

    def estilo(self, col, fila):
        c = self.celda(col, fila)
        return c.get("s") if c is not None else None

    def ultima_fila(self):
        return max(self.filas)


def bloques(hoja, columnas_max):
    """{codigo_departamento: (columna_curso, [filas con curso])} para los bloques existentes."""
    res = {}
    for col in range(1, columnas_max):
        if (hoja.texto(col, 5) or "").strip().lower() != "curso":
            continue
        filas = [f for f in range(PRIMERA_FILA, hoja.ultima_fila() + 1) if hoja.texto(col + 1, f)]
        if not filas:
            continue
        prefijo = re.match(r"[A-Z]+", hoja.texto(col + 1, filas[0]).strip()).group()
        res[prefijo] = (col, filas)
    return res


def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true")
    ap.add_argument("--excel", type=Path, default=RUTA_EXCEL, help="Archivo a modificar.")
    args = ap.parse_args()
    ruta = args.excel

    cursos = C.leer_coleccion("courses")[0]
    departamentos = {d["codigo_departamento"]: d for d in C.leer_coleccion("departments")[0]}
    por_depto = {}
    for c in cursos:
        por_depto.setdefault(c["departamento"], []).append(c)

    with zipfile.ZipFile(ruta) as z:
        xml = z.read(HOJA)
    hoja = Hoja(xml)
    dim = hoja.raiz.find(q("dimension")).get("ref")
    max_col = col_a_num(re.search(r":([A-Z]+)", dim).group(1))
    existentes = bloques(hoja, max_col + 1)

    cambios = 0
    siguiente = max_col + 2
    nuevos_bloques = []
    for dep, lista in por_depto.items():
        if dep in existentes:
            col, filas = existentes[dep]
        else:
            col = siguiente
            siguiente += 3
            filas = []
            facultad = departamentos[dep]["facultad"]
            nuevos_bloques.append((dep, col, facultad, departamentos[dep]["nombre"]))
            hoja.escribir(col, 3, facultad, hoja.estilo(COL_BASE, 3))
            hoja.escribir(col + 1, 3, None, hoja.estilo(COL_BASE + 1, 3))
            hoja.escribir(col, 4, departamentos[dep]["nombre"], hoja.estilo(COL_BASE, 4))
            hoja.escribir(col + 1, 4, None, hoja.estilo(COL_BASE + 1, 4))
            hoja.escribir(col, 5, "Curso", hoja.estilo(COL_BASE, 5))
            hoja.escribir(col + 1, 5, "Código", hoja.estilo(COL_BASE + 1, 5))
        e_curso = hoja.estilo(col, PRIMERA_FILA) or hoja.estilo(COL_BASE, PRIMERA_FILA)
        e_cod = hoja.estilo(col + 1, PRIMERA_FILA) or hoja.estilo(COL_BASE + 1, PRIMERA_FILA)
        actuales = [(hoja.texto(col, f), hoja.texto(col + 1, f)) for f in filas]
        deseados = [(c["nombre"], c["codigo_curso"]) for c in lista]
        if [(n.strip(), k.strip()) for n, k in actuales if n] == deseados:
            continue
        cambios += 1
        print(f"  {dep}: {len(actuales)} -> {len(deseados)} cursos")
        for i, (nombre, codigo) in enumerate(deseados):
            hoja.escribir(col, PRIMERA_FILA + i, nombre, e_curso)
            hoja.escribir(col + 1, PRIMERA_FILA + i, codigo, e_cod)
        for f in range(PRIMERA_FILA + len(deseados), hoja.ultima_fila() + 1):
            if hoja.texto(col + 1, f) or hoja.texto(col, f):
                hoja.escribir(col, f, None, hoja.estilo(col, f))
                hoja.escribir(col + 1, f, None, hoja.estilo(col + 1, f))

    for dep, col, facultad, nombre in nuevos_bloques:
        merges = hoja.raiz.find(q("mergeCells"))
        for fila in (3, 4):
            ET.SubElement(merges, q("mergeCell"), {"ref": f"{num_a_col(col)}{fila}:{num_a_col(col + 1)}{fila}"})
        merges.set("count", str(len(merges)))
        cols = hoja.raiz.find(q("cols"))
        for e in list(cols):
            if int(e.get("min")) <= col <= int(e.get("max")):
                antes, despues = int(e.get("min")), int(e.get("max"))
                ancho = e.attrib.copy()
                e.set("min", str(antes))
                e.set("max", str(col - 1))
                cols.append(ET.Element(q("col"), dict(ancho, min=str(col), max=str(col), width="52")))
                cols.append(ET.Element(q("col"), dict(ancho, min=str(col + 1), max=str(col + 1), width="9.7")))
                cols.append(ET.Element(q("col"), dict(ancho, min=str(col + 2), max=str(despues))))
                if int(e.get("min")) > int(e.get("max")):
                    cols.remove(e)
                break
        cols[:] = sorted(cols, key=lambda e: int(e.get("min")))
        print(f"  Bloque nuevo {dep} ({nombre}, {facultad}) en columnas {num_a_col(col)}-{num_a_col(col + 1)}")

    ultima_col = max(siguiente - 2, max_col)
    hoja.raiz.find(q("dimension")).set("ref", f"A1:{num_a_col(ultima_col)}{hoja.ultima_fila()}")
    print(f"Bloques con cambios: {cambios + len(nuevos_bloques)}")
    if not args.aplicar:
        print("\n[SIMULACIÓN] No se escribió nada. Usa --aplicar (con el Excel cerrado).")
        return

    nuevo_xml = ET.tostring(hoja.raiz, encoding="utf-8", xml_declaration=True)
    copia = ruta.with_suffix(".xlsx.bak")
    try:
        shutil.copyfile(ruta, copia)
        temporal = ruta.with_suffix(".xlsx.tmp")
        with zipfile.ZipFile(copia) as zin, zipfile.ZipFile(temporal, "w", zipfile.ZIP_DEFLATED) as zout:
            for item in zin.infolist():
                zout.writestr(item, nuevo_xml if item.filename == HOJA else zin.read(item.filename))
        temporal.replace(ruta)
    except PermissionError:
        sys.exit("No se pudo escribir el Excel: ciérralo en Excel y repite el comando.")
    print(f"Universidad.xlsx actualizado (copia de seguridad: {copia.name}).")


if __name__ == "__main__":
    main()

