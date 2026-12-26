"""
Reconstruye las mallas de `programs` según el estándar de mallas (ESTANDARES.md, sección 11.3).

Para cada carrera:
  - Conserva los semestres 1-6 oficiales (los que vienen de Universidad.tex); las carreras
    generadas (MEC, AMU, PEF) parten de cero.
  - Agrega los cupos `IDIOMA-1`..`IDIOMA-6` (semestres 1-6) y los laboratorios CBC101-107
    (desde el semestre 3) en las carreras STEM.
  - Completa cada semestre hasta 7 ramos (STEM) o 5-7 (otras facultades) con cursos propios y de
    servicio, respetando los pre_requisito.
  - 5° año (semestres 9-10): 3 cursos obligatorios (práctica, metodología/investigación y titulación)
    + 4 cupos `ELECTIVO` por semestre.
  - Quita los cursos CBC/CIC de las carreras que no son STEM.

Uso:
  py "script/ConstruirMallas.py"             # simula y muestra el resumen
  py "script/ConstruirMallas.py" --aplicar   # reescribe Base Datos/Carreras.js
  py "script/ConstruirMallas.py" --carrera IEL --ver
"""

import argparse
import re
import sys
from collections import defaultdict

import Comun as C

LABS = C.LABS_POR_CARRERA
STEM = set(LABS)
IDIOMAS = list(C.DEPARTAMENTOS_IDIOMA)
EXCLUSIVOS = C.EXCLUSIVOS_CARRERA
SEM_MIN_EXCLUSIVO = C.SEMESTRE_MIN_EXCLUSIVO
SEMESTRES_BASE = 8

# Cursos obligatorios del 5° año: (semestre 9, semestre 10)
QUINTO_STEM = (["CIC102", "CIC104"], ["CBC109", "CIC105", "CIC106"])
QUINTO = {
    "FEN": (["FEN122", "FEN125", "FEN123"], ["FEN124", "FEN126", "FEN127"]),
    "ART": (["CBA100", "CBA103", "CBA101"], ["CBA102", "CBA104", "CBA105"]),
    "PED": (["PED112", "PED114", "PED113"], ["PED117", "PED115", "PED116"]),
}
GRUPO = {"FEN": "FEN", "AVI": "ART", "AMU": "ART", "ALI": "ART", "ATE": "ART",
         "PEF": "PED", "PEL": "PED", "PEM": "PED", "PIN": "PED"}

ING = ["CBC100", "MAT103", "FIS101", "INF100", "CIC100", "MAT104", "MAT115", "MAT116", "QUI101",
       "MAT105", "INF101", "FIS106", "MAT135", "FIS110", "MAT132", "MAT133", "FIS104", "CIC101",
       "FIL100", "MAT106", "MAT107", "FIS107", "FIS102", "CIC103", "QUI102", "INF102", "FIS115",
       "FIS119", "MAT148", "INF103", "MAT134", "MAT149", "INF104", "MAT123", "MAT131", "MAT151"]
PED = [f"PED{n}" for n in (100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 111)]
SERVICIO = {
    "IEL": ING[:25] + ["FIS114", "INF106", "INF115", "INF105", "FIS108", "MEC104", "MEC116", "MEC115",
                       "INF108"] + ING[25:],
    "MEC": ING[:25] + ["ICV100", "ICV101", "ICV103", "ICV104", "ICV117", "PRI100", "PRI101", "PRI103",
                       "IEL100", "IEL101", "IEL105", "IEL106", "IND105", "IND113"] + ING[25:],
    "ICV": ING[:25] + ["PRI100", "MEC100", "MEC102", "IND103", "IND114", "IND115", "FEN100", "IEL100"]
           + ING[25:],
    "INF": ING[:25] + ["IND100", "IND101", "IND102", "IND108", "IND114", "IEL105", "IEL109", "MAT147"]
           + ING[25:],
    "IND": ING[:25] + ["FEN100", "FEN101", "FEN103", "FEN106", "FEN112", "FEN113", "FEN116", "FEN110",
                       "MEC100", "MEC101", "PRI100", "PRI101"] + ING[25:],
    "FIS": ["CBC100", "MAT103", "MAT115", "MAT104", "MAT116", "MAT105", "MAT106", "MAT132", "MAT133",
            "MAT134", "MAT135", "MAT131", "MAT107", "MAT110", "MAT111", "MAT130", "MAT151", "QUI101",
            "QUI102", "INF100", "INF101", "INF102", "AST100", "AST101", "FIL100", "QUI124", "MAT108",
            "MAT112", "MAT149"],
    "QUI": ["CBC100", "MAT103", "MAT104", "MAT115", "MAT116", "MAT105", "MAT132", "MAT135", "FIS101",
            "FIS106", "FIS110", "FIS107", "FIS115", "INF100", "INF101", "FIL100", "BIO101", "BIO104",
            "BIO114", "PRI100", "PRI101", "PRI103", "PRI104", "PRI105", "MAT106", "MAT133", "QUI125"],
    "BIO": ["CBC100", "MAT103", "MAT104", "MAT135", "QUI101", "QUI102", "QUI103", "QUI104", "QUI106",
            "FIS101", "FIS110", "INF100", "INF101", "FIL100", "MAT115", "MAT116", "QUI126", "QUI105",
            "FIS115"],
    "AST": ["CBC100", "MAT103", "MAT115", "MAT104", "MAT116", "MAT105", "MAT106", "MAT132", "MAT133",
            "MAT134", "MAT135", "MAT107", "MAT131", "MAT151", "FIS101", "FIS102", "FIS104", "FIS105",
            "FIS106", "FIS107", "FIS110", "FIS111", "FIS112", "FIS113", "FIS114", "FIS115", "FIS116",
            "FIS117", "FIS120", "FIS122", "INF100", "INF101", "INF102", "QUI101", "FIL100"],
    "MAT": ["CBC100", "FIS101", "FIS104", "FIS106", "FIS110", "INF100", "INF101", "INF102", "INF104",
            "INF107", "QUI101", "FIL100", "FIS115", "FIS107"],
    "FEN": ["MAT103", "MAT104", "MAT135", "MAT115", "MAT116", "MAT105", "MAT148", "MAT149", "INF100",
            "INF101", "INF103", "IND109", "IND112", "IND114", "IND115", "IND101", "IND120", "IND116",
            "IND110", "IND119", "FIL100", "MAT123"],
    "AVI": ["FIL100", "AMU100", "AMU101", "ATE143", "ATE121", "ALI100", "ALI101", "ATE101"],
    "AMU": ["FIL100", "PED105", "PED100", "AVI117", "AVI123", "ALI100", "ALI101", "ATE150", "ATE113",
            "ATE114", "ATE116", "ATE117", "PED106", "PED107", "ALI102", "AVI118", "ATE143", "PED101"],
    "ALI": ["FIL100", "PEL100", "PEL106", "PEL111", "PEL112", "PEL113", "PEL115", "PEL125", "PEL133",
            "PEL134", "PEL135", "PEL136", "PEL137", "PEL138", "PEL139", "AVI117", "AVI123", "ATE127",
            "ATE142", "ATE122", "ATE124"],
    "ATE": ["FIL100", "AMU100", "AMU101", "AVI117", "AVI123", "ALI100", "ALI111", "ALI112", "ALI113",
            "ATE150"],
    "PEF": PED + ["FIL100", "BIO104", "BIO124"],
    "PEL": PED + ["FIL100", "ALI100", "ALI101", "ALI102", "ALI115", "AVI117"],
    "PEM": PED + ["MAT133", "MAT134", "MAT136", "MAT137", "MAT138", "MAT141", "MAT142", "MAT143", "MAT110",
                  "MAT111", "MAT126", "MAT119", "MAT120", "MAT108", "MAT109", "INF101", "FIS100","MAT103", "MAT104", "MAT105", "MAT115", "MAT116", "MAT101", "MAT102", "MAT123",
                  "MAT124", "MAT125", "MAT135", "MAT132", "MAT141", "FIL100", "INF100", "FIS101",
                  "MAT100", "MAT106", "MAT137", "MAT107"],
    "PIN": PED + ["PEL137", "PEL104", "PEL132", "PEL109", "PEL110", "PEL118", "PEL121", "PEL124",
                  "PEL138", "FIL100"],
}


def codigos_fijos(carrera):
    """Cursos que el estándar coloca en lugares fijos (no entran al relleno)."""
    lab = LABS.get(carrera, 0)
    fijos = {f"CBC{100 + k}" for k in range(1, 8)} | {"CBC108", "CBC109", "CIC102", "CIC104", "CIC105",
                                                      "CIC106"}
    for a, b in QUINTO.values():
        fijos |= set(a) | set(b)
    return fijos


def quinto_anio(carrera):
    """Obligatorios de los semestres 9 y 10 y cursos que quedan para el núcleo."""
    if carrera in STEM:
        s9, s10 = list(QUINTO_STEM[0]), list(QUINTO_STEM[1])
        extra = []
        if LABS[carrera] == 7:
            s9.append("CBC107")
            extra.append("CBC108")
        else:
            s9.append("CBC108")
        return s9, s10, extra
    a, b = QUINTO[GRUPO[carrera]]
    return list(a), list(b), []


class Constructor:
    def __init__(self):
        self.cursos = {c["codigo_curso"]: c for c in C.leer_coleccion("courses")[0]}
        self.carreras, self.prefijo, self.sufijo = C.leer_coleccion("programs")
        self.relajados = []
        self._depth = {}

    def depth(self, cod):
        if cod not in self._depth:
            pre = self.cursos[cod].get("pre_requisito") or []
            self._depth[cod] = 1 + max((self.depth(p) for p in pre), default=0)
        return self._depth[cod]

    def prereqs(self, cod):
        return self.cursos[cod].get("pre_requisito") or []

    def es_oficial(self, doc):
        return "Universidad.tex" in (doc.get("fuente_malla") or "")

    def prefijo_oficial(self, doc):
        """Semestres 1-6 oficiales sin los cursos que el estándar coloca en otro lugar."""
        cod = doc["codigo_carrera"]
        if not self.es_oficial(doc):
            return {s: [] for s in range(1, 7)}
        fijos = codigos_fijos(cod)
        prohibidos = set()
        if cod not in STEM:
            prohibidos = {c for c in self.cursos if c.startswith(("CBC", "CIC"))}
        res = {}
        for s in range(1, 7):
            res[s] = [c for c in doc["malla"][s - 1]["cursos"]
                      if c in self.cursos and c not in fijos and c not in prohibidos
                      and c not in EXCLUSIVOS and self.cursos[c]["departamento"] not in IDIOMAS]
        return res

    def relajar_prerrequisitos(self):
        """Si una malla oficial pone un curso en el mismo semestre (o antes) que su prerrequisito,
        se respeta la malla oficial y se quita ese prerrequisito."""
        for doc in self.carreras:
            pref = self.prefijo_oficial(doc)
            pos = {c: s for s, l in pref.items() for c in l}
            for c, s in list(pos.items()):
                for p in list(self.prereqs(c)):
                    if p in pos and pos[p] >= s:
                        previos = [q for q in self.prereqs(p) if q in pos and pos[q] < s]
                        nuevo = [x for x in self.prereqs(c) if x != p]
                        nuevo += [q for q in previos if q not in nuevo]
                        self.cursos[c]["pre_requisito"] = nuevo or None
                        self.relajados.append((doc["codigo_carrera"], c, p))
        self._depth = {}

    def construir(self, doc):
        cod = doc["codigo_carrera"]
        self._cod = cod
        stem = cod in STEM
        labs = LABS.get(cod, 0)
        fijos = codigos_fijos(cod)
        s9, s10, extra_nucleo = quinto_anio(cod)
        prohibidos = set()
        if not stem:
            prohibidos = {c for c in self.cursos if c.startswith(("CBC", "CIC"))}

        reservado = {s: 0 for s in range(1, 9)}
        for s in range(1, 7):
            reservado[s] += 1
        for k in range(1, labs + 1):
            if 2 + k <= 8:
                reservado[2 + k] += 1

        oficial = self.es_oficial(doc)
        malla = self.prefijo_oficial(doc)
        malla.update({7: [], 8: []})

        tam = {}
        for s in range(1, 9):
            tam[s] = 7 if stem else 6
            if not stem and len(malla[s]) + reservado[s] > tam[s]:
                tam[s] = min(7, len(malla[s]) + reservado[s])
        desbordes = []
        requeridos = {p for l in malla.values() for c in l for p in self.prereqs(c)}
        for s in range(1, 9):
            while len(malla[s]) + reservado[s] > tam[s]:
                libres = [c for c in malla[s] if c not in requeridos]
                ajenos = [c for c in libres if self.cursos[c]["departamento"] != cod]
                c = (ajenos or libres or malla[s])[-1]
                malla[s].remove(c)
                desbordes.append((s, c))

        colocado = {c: s for s in malla for c in malla[s]}

        propios = sorted(c for c in self.cursos
                         if self.cursos[c]["departamento"] == cod and c not in fijos
                         and c not in prohibidos and (c not in EXCLUSIVOS or EXCLUSIVOS[c] == cod))
        n_prop = len(propios)
        est, orden = {}, {}
        for i, c in enumerate(propios):
            est[c] = 1 + (i * SEMESTRES_BASE) // max(n_prop, 1)
            orden[c] = (0, i)
        servicio = [c for c in SERVICIO.get(cod, []) if c in self.cursos and c not in fijos
                    and c not in prohibidos and self.cursos[c]["departamento"] not in IDIOMAS]
        for i, c in enumerate(servicio):
            est.setdefault(c, max(self.depth(c), 1 + (i * SEMESTRES_BASE) // len(servicio)))
            orden.setdefault(c, (1, i))
        for s, c in desbordes:
            est[c] = max(est.get(c, 1), s + 1) if self.cursos[c]["departamento"] == cod else 7
            orden[c] = (-1, s)

        forzados = {}
        for c in extra_nucleo:
            forzados[c] = 8
        for c, dueno in EXCLUSIVOS.items():
            if dueno == cod:
                forzados[c] = 6
        for c, s in forzados.items():
            est[c], orden[c] = s, (-1, 0)

        pendientes = [c for c in est if c not in colocado]
        self._pendientes = pendientes

        def agregar_prerrequisitos(c):
            for p in self.prereqs(c):
                if (p in self.cursos and p not in colocado and p not in fijos and p not in prohibidos
                        and self.cursos[p]["departamento"] not in IDIOMAS):
                    if p not in est:
                        est[p], orden[p] = max(self.depth(p), est[c] - 1), (1, 999)
                        pendientes.append(p)
                    agregar_prerrequisitos(p)

        for c in list(pendientes):
            agregar_prerrequisitos(c)

        # un prerrequisito no puede tener una fecha ideal posterior a la de su dependiente
        cambio = True
        while cambio:
            cambio = False
            for c in pendientes:
                for p in self.prereqs(c):
                    if p in pendientes and est[p] > max(1, est[c] - 1):
                        est[p] = max(1, est[c] - 1)
                        cambio = True
        limite = {}

        def fijar_limite(c, lim):
            for p in self.prereqs(c):
                if p in est and p not in colocado:
                    limite[p] = min(limite.get(p, 99), lim - 1)
                    fijar_limite(p, limite[p])

        for c, s in forzados.items():
            fijar_limite(c, s)

        for c in extra_nucleo:
            if c in pendientes and len(malla[8]) + reservado[8] < tam[8]:
                malla[8].append(c)
                colocado[c] = 8
                pendientes.remove(c)

        faltan = {}
        for s in range(1, 9):
            cupo = tam[s] - reservado[s] - len(malla[s])
            while cupo > 0:
                elegibles = [c for c in pendientes if self._elegible(c, s, colocado)
                             and not (c in forzados and s < forzados[c])]
                if not elegibles:
                    break
                def clave(c):
                    if est[c] > s:
                        return (limite.get(c, 99), 1, orden[c][0], orden[c][1], est[c])
                    if oficial:
                        return (limite.get(c, 99), 0, orden[c][0], est[c], orden[c][1])
                    return (limite.get(c, 99), 0, est[c], orden[c][0], orden[c][1])

                elegibles.sort(key=clave)
                c = elegibles[0]
                malla[s].append(c)
                colocado[c] = s
                pendientes.remove(c)
                cupo -= 1
            if cupo > 0:
                faltan[s] = cupo

        salida = []
        for s in range(1, 9):
            cursos = list(malla[s])
            for k in range(1, labs + 1):
                if 2 + k == s:
                    cursos.append(f"CBC{100 + k}")
            if s <= 6:
                cursos.append(f"IDIOMA-{s}")
            salida.append({"semestre": s, "cursos": cursos})
        salida.append({"semestre": 9, "cursos": s9 + ["ELECTIVO"] * 4})
        salida.append({"semestre": 10, "cursos": s10 + ["ELECTIVO"] * 4})
        return salida, faltan, desbordes, pendientes

    def _elegible(self, c, s, colocado):
        if c in EXCLUSIVOS and s < SEM_MIN_EXCLUSIVO:
            return False
        dep = self.cursos[c]["departamento"]
        if dep != self._cod and not self.prereqs(c):
            # un curso básico ajeno no se agrega después de uno más avanzado de la misma materia
            n = int(c[len(dep):])
            if any(self.cursos[d]["departamento"] == dep and int(d[len(dep):]) > n and ds < s
                   for d, ds in colocado.items()):
                return False
        if any(c in self.prereqs(d) and ds <= s for d, ds in colocado.items()):
            return False
        return all(colocado.get(p, 99) < s for p in self.prereqs(c) if p in colocado or p in self._pendientes)

    def violaciones(self, malla):
        pos = {}
        for s in malla:
            for c in s["cursos"]:
                pos[c] = s["semestre"]
        errores = []
        for s in malla:
            for c in s["cursos"]:
                if c in self.cursos:
                    for p in self.prereqs(c):
                        if p in pos and pos[p] >= s["semestre"]:
                            errores.append((s["semestre"], c, p, pos.get(p)))
        return errores


def main():
    C.configurar_salida()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--aplicar", action="store_true", help="Reescribe Base Datos/Carreras.js.")
    ap.add_argument("--carrera", help="Solo esta carrera.")
    ap.add_argument("--ver", action="store_true", help="Muestra la malla de cada carrera.")
    args = ap.parse_args()

    b = Constructor()
    b.relajar_prerrequisitos()
    if b.relajados:
        print(f"Prerrequisitos relajados por mallas oficiales: {len(b.relajados)}")
        for c, cu, pr in b.relajados:
            print(f"  {c}: {cu} ya no exige {pr}")
    total_faltan = 0
    for doc in b.carreras:
        cod = doc["codigo_carrera"]
        if args.carrera and cod != args.carrera:
            continue
        malla, faltan, desbordes, sobran = b.construir(doc)
        viol = b.violaciones(malla)
        tamanos = [len(s["cursos"]) for s in malla]
        print(f"\n{cod}: ramos por semestre {tamanos}")
        if faltan:
            print(f"  FALTAN cursos (semestre: cantidad): {faltan}")
            total_faltan += sum(faltan.values())
        if desbordes:
            print("  Movidos del semestre oficial:", ", ".join(f"S{s} {c}" for s, c in desbordes))
        if sobran:
            print("  Sin ubicar:", ", ".join(sobran[:12]), "..." if len(sobran) > 12 else "")
        for s, c, p, ps in viol:
            print(f"  PRERREQUISITO: S{s} {c} requiere {p} (en S{ps})")
        if args.ver:
            for s in malla:
                print(f"  S{s['semestre']:>2}: " + " ".join(s["cursos"]))
        if args.aplicar:
            doc["malla"] = malla
            doc["duracion_semestres"] = len(malla)
            doc["creditos_totales"] = 30 * sum(len(s["cursos"]) for s in malla)
            doc["fuente_malla"] = ("Universidad.tex (semestres 1-6) + estándar de mallas"
                                   if "Universidad.tex" in doc.get("fuente_malla", "")
                                   else "generada según el estándar de mallas")
    print(f"\nTotal de cursos que faltan: {total_faltan}")
    if args.aplicar:
        C.escribir_coleccion("programs", b.carreras, b.prefijo, b.sufijo, comentar=lambda d: d["nombre"])
        print("Carreras.js actualizado.")
        usados = {c for d in b.carreras for s in d["malla"] for c in s["cursos"]}
        sin_malla = 0
        for c in b.cursos.values():
            if c["codigo_curso"] not in usados and c["electivo"] == "no":
                c["electivo"] = "si"
                sin_malla += 1
        cursos, pre, suf = C.leer_coleccion("courses")
        for c in cursos:
            c["electivo"] = b.cursos[c["codigo_curso"]]["electivo"]
            c["pre_requisito"] = b.cursos[c["codigo_curso"]].get("pre_requisito")
        C.escribir_coleccion("courses", cursos, pre, suf, comentar=lambda d: d["nombre"])
        print(f"Cursos.js actualizado: {len(b.relajados)} prerrequisitos relajados y {sin_malla} cursos "
              f"que no están en ninguna malla marcados como electivos.")


if __name__ == "__main__":
    main()
