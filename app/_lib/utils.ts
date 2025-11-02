import { SheetSport, SheetMonth } from "@prisma/client";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function translateSport(sport: SheetSport): string {
    const translations: Record<SheetSport, string> = {
        SOCCER: "Futebol",
        BASKETBALL: "Basquete",
    };
    return translations[sport] || sport;
}

export function translateMonth(month: SheetMonth): string {
    const translations: Record<SheetMonth, string> = {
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
    };
    return translations[month] || month;
}

   export function getBadgeVariant(sport: SheetSport) {
        switch (sport) {
            case SheetSport.SOCCER:
                return "soccer" as const;
            case SheetSport.BASKETBALL:
                return "basketball" as const;
            default:
                return "outline" as const;
        }
    }

    export function getHoverBorderColor(sport: SheetSport) {
        switch (sport) {
            case SheetSport.SOCCER:
                return "hover:border-primary/50";
            case SheetSport.BASKETBALL:
                return "hover:border-orange-500/50";
            default:
                return "hover:border-primary/50";
        }
    }