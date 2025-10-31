import { SheetSport } from "@prisma/client"

export const SHEET_SPORT_LABELS = {
    SOCCER: "Futebol",
    BASKETBALL: "Basquete",
}

export const SHEET_MONTH_LABELS = {
    JANUARY: "Janeiro",
    FEBRUARY: "Fevereiro",
    MARCH: "Março",
    APRIL: "Abril",
    MAY: "Maio",
    JUNE: "Junho",
    JULY: "Julho",
    AUGUST: "Agosto",
    SEPTEMBER: "Setembro",
    OCTOBER: "Outubro",
    NOVEMBER: "Novembro",
    DECEMBER: "Dezembro",
}

export const SHEET_SPORT_OPTIONS = [{
    value: SheetSport.SOCCER,
    label: "Futebol",
}, {
    value: SheetSport.BASKETBALL,
    label: "Basquete",
}]

export const SHEET_MONTH_OPTIONS = [{
    value: "JANUARY",
    label: "Janeiro",
}, {
    value: "FEBRUARY",
    label: "Fevereiro",
}, {
    value: "MARCH",
    label: "Março",
}, {
    value: "APRIL",
    label: "Abril",
}, {
    value: "MAY",
    label: "Maio",
}, {
    value: "JUNE",
    label: "Junho",
}, {
    value: "JULY",
    label: "Julho",
}, {
    value: "AUGUST",
    label: "Agosto",
}, {
    value: "SEPTEMBER",
    label: "Setembro",
}, {
    value: "OCTOBER",
    label: "Outubro",
}, {
    value: "NOVEMBER",
    label: "Novembro",
}, {
    value: "DECEMBER",
    label: "Dezembro",
}]