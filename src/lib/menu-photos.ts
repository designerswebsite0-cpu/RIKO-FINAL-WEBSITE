import type { MenuItem } from "@/types/domain";

const verifiedPhotos: Record<string, { original: string; photo: string }> = {
  "bomba-de-choclo": {
    "original": "/menu-assets/bomba_de_choclo.png",
    "photo": "/menu-photos/bomba_de_choclo.png"
  },
  "papas-umami": {
    "original": "/menu-assets/papas_umami.png",
    "photo": "/menu-photos/papas_umami.png"
  },
  "croquetas-de-queso-fresco": {
    "original": "/menu-assets/croquetas_de_queso_fresco.png",
    "photo": "/menu-photos/croquetas_de_queso_fresco.png"
  },
  "verde-bombas": {
    "original": "/menu-assets/verde_bombas.png",
    "photo": "/menu-photos/verde_bombas.png"
  },
  "queso-bombas": {
    "original": "/menu-assets/queso_bombas.png",
    "photo": "/menu-photos/queso_bombas.png"
  },
  "sopa-de-garbanso": {
    "original": "/menu-assets/sopa_de_garbanso.png",
    "photo": "/menu-photos/sopa_de_garbanso.png"
  },
  "ensalada-mercado-verde": {
    "original": "/menu-assets/ensalada_mercado.png",
    "photo": "/menu-photos/ensalada_mercado.png"
  },
  "ensalad-de-camar-n-y-pomelo": {
    "original": "/menu-assets/ensalada_camaron_pomelo.png",
    "photo": "/menu-photos/ensalada_camaron_pomelo.png"
  },
  "tostada-de-at-n": {
    "original": "/menu-assets/tostada_de_atun.png",
    "photo": "/menu-photos/tostada_de_atun.png"
  },
  "brochetas-de-pollo": {
    "original": "/menu-assets/brochetas_de_pollo.png",
    "photo": "/menu-photos/brochetas_de_pollo.png"
  },
  "pollo-a-la-brasa": {
    "original": "/menu-assets/pollo_a_la_brasa.png",
    "photo": "/menu-photos/pollo_a_la_brasa.png"
  },
  "costillas-del-fuego": {
    "original": "/menu-assets/costillas_del_fuego.png",
    "photo": "/menu-photos/costillas_del_fuego.png"
  },
  "costillas-andinas": {
    "original": "/menu-assets/costillas.png",
    "photo": "/menu-photos/costillas.png"
  },
  "pina-fuego": {
    "original": "/menu-assets/pina_fuego.png",
    "photo": "/menu-photos/pina_fuego.png"
  },
  "chicha-morada": {
    "original": "/menu-assets/chicha_morada.png",
    "photo": "/menu-photos/chicha_morada.png"
  },
  "brisa-de-durazno-andino": {
    "original": "/menu-assets/brisa_de_durazno_andino.png",
    "photo": "/menu-photos/brisa_de_durazno_andino.png"
  },
  "bosque-rubi": {
    "original": "/menu-assets/bosque_rubi.png",
    "photo": "/menu-photos/bosque_rubi.png"
  },
  "atardecer-de-la-selva": {
    "original": "/menu-assets/atardecer_de_la_selva.png",
    "photo": "/menu-photos/atardecer_de_la_selva.png"
  },
  "agua-fresco": {
    "original": "/menu-assets/agua_fresco.png",
    "photo": "/menu-photos/agua_fresco.png"
  },
  "sand-a-picante": {
    "original": "/menu-assets/sandia_picante.png",
    "photo": "/menu-photos/sandia_picante.png"
  },
  "granada-y-ki-n": {
    "original": "/menu-assets/granada_y_kion.png",
    "photo": "/menu-photos/granada_y_kion.png"
  },
  "limonada-cremosa": {
    "original": "/menu-assets/limonada_cremosa.png",
    "photo": "/menu-photos/limonada_cremosa.png"
  },
  "poncho-de-mango": {
    "original": "/menu-assets/poncho_de_mango.png",
    "photo": "/menu-photos/poncho_de_mango.png"
  }
};

export function menuPhoto(item: Pick<MenuItem, "slug" | "imageUrl">) {
  const match = verifiedPhotos[item.slug];
  return match && item.imageUrl === match.original ? match.photo : item.imageUrl;
}
