r"""
Copia los archivos de consola del proyecto hacia la carpeta de consolas de DataGrip.

Esto mantiene los archivos .js de MongoDB que usas en DataGrip actualizados con las
versiones que están en el repositorio (Base Datos/).

Uso:
  py "script/SincronizarDataGrip.py" --dry-run
  py "script/SincronizarDataGrip.py" --yes
  py "script/SincronizarDataGrip.py" --yes --destino "RUTA/consoles/db/<id>"

La carpeta de destino se toma de --destino, de la variable de entorno DATAGRIP_DESTINO o, si no hay
ninguna, se autodetecta en %APPDATA%\JetBrains\DataGrip*\consoles\db\* cuando hay una sola con
archivos de este proyecto.
"""

import argparse
import filecmp
import os
import shutil
import sys
from datetime import datetime
from pathlib import Path

import Comun as C

ARCHIVOS_DEFAULT = [f"{archivo}.js" for archivo in C.COLECCIONES.values()] + ["University.js", "console.js"]

ORIGEN_DEFAULT = C.DIR_JS
ENV_DESTINO = "DATAGRIP_DESTINO"


def detectar_destino():
    """Carpeta de consolas de DataGrip: variable de entorno DATAGRIP_DESTINO o, si no está,
    la única carpeta de consolas de DataGrip que ya contiene archivos de este proyecto."""
    env = os.environ.get(ENV_DESTINO)
    if env:
        return Path(env)
    appdata = os.environ.get("APPDATA")
    if not appdata:
        return None
    candidatas = [d for d in Path(appdata, "JetBrains").glob("DataGrip*/consoles/db/*")
                  if (d / "University.js").exists() or (d / "Alumnos.js").exists()]
    if len(candidatas) == 1:
        return candidatas[0]
    if len(candidatas) > 1:
        print("Hay varias carpetas de consolas de DataGrip con archivos del proyecto:")
        for d in candidatas:
            print(f"  {d}")
    return None


def sincronizar(origen, destino, archivos, dry_run=False, backup=False, yes=False):
    if not origen.exists():
        print(f"ERROR: No existe la carpeta de origen: {origen}")
        return False

    if not destino.exists():
        print(f"ERROR: No existe la carpeta de destino: {destino}")
        return False

    a_copiar = []
    iguales = []
    no_encontrados = []

    for nombre in archivos:
        src = origen / nombre
        dst = destino / nombre

        if not src.exists():
            no_encontrados.append(nombre)
            continue

        if dst.exists() and filecmp.cmp(str(src), str(dst), shallow=False):
            iguales.append(nombre)
        else:
            a_copiar.append((src, dst, nombre))

    print(f"\nOrigen:  {origen}")
    print(f"Destino: {destino}")
    print(f"\nArchivos iguales (sin cambios): {len(iguales)}")
    for nombre in sorted(iguales):
        print(f"  {nombre}")

    if no_encontrados:
        print(f"\nArchivos no encontrados en origen: {len(no_encontrados)}")
        for nombre in sorted(no_encontrados):
            print(f"  {nombre}")

    if not a_copiar:
        print("\nNo hay archivos que copiar.")
        return True

    print(f"\nArchivos a copiar/sobrescribir: {len(a_copiar)}")
    for src, dst, nombre in a_copiar:
        if dst.exists():
            print(f"  {nombre}: sobrescribir destino")
        else:
            print(f"  {nombre}: crear en destino")

    if dry_run:
        print("\n[MODO SIMULACIÓN] No se copió nada.")
        return True

    if not yes:
        respuesta = input("\n¿Copiar los archivos? [s/N]: ").strip().lower()
        if respuesta not in ("s", "si", "sí"):
            print("Operación cancelada.")
            return True

    if backup:
        marca = datetime.now().strftime("%Y%m%d_%H%M%S")
        for src, dst, nombre in a_copiar:
            if dst.exists():
                backup_path = destino / f"{nombre}.{marca}.bak"
                shutil.copy2(str(dst), str(backup_path))
        print(f"\nBackups creados en: {destino} (extensión .{marca}.bak)")

    for src, dst, nombre in a_copiar:
        shutil.copy2(str(src), str(dst))

    print(f"\nCopiados {len(a_copiar)} archivo(s) a DataGrip.")
    return True


def main():
    parser = argparse.ArgumentParser(
        description="Copia los archivos de consola del proyecto a la carpeta de consolas de DataGrip."
    )
    parser.add_argument(
        "--origen",
        type=Path,
        default=ORIGEN_DEFAULT,
        help=f"Carpeta de origen. Por defecto: {ORIGEN_DEFAULT}",
    )
    parser.add_argument(
        "--destino",
        type=Path,
        default=None,
        help=f"Carpeta de destino en DataGrip. Por defecto: variable {ENV_DESTINO} o autodetección.",
    )
    parser.add_argument(
        "--archivos",
        nargs="+",
        default=ARCHIVOS_DEFAULT,
        help=f"Lista de archivos a sincronizar. Por defecto: {ARCHIVOS_DEFAULT}",
    )
    parser.add_argument(
        "--backup",
        action="store_true",
        help="Crea una copia de seguridad de los archivos destino antes de sobrescribirlos.",
    )
    parser.add_argument(
        "--yes", "-y",
        action="store_true",
        help="Copia sin pedir confirmación.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Muestra qué se copiaría sin hacer cambios.",
    )
    args = parser.parse_args()

    destino = args.destino or detectar_destino()
    if destino is None:
        sys.exit(f"No se encontró la carpeta de consolas de DataGrip. Usa --destino RUTA o define la "
                 f"variable de entorno {ENV_DESTINO}.")

    exit_code = 0 if sincronizar(
        args.origen, destino, args.archivos, args.dry_run, args.backup, args.yes
    ) else 1
    sys.exit(exit_code)


if __name__ == "__main__":
    main()
