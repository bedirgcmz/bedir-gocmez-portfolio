export type EducationIconKey = 'faCode' | 'faLaptopCode' | 'faPersonChalkboard' | 'faPersonWalkingArrowRight';

export interface Education {
    id: number;
    icon: EducationIconKey;
    title: string;
    company: string;
    description: string[];
    date: string;
  }

const educationIcons: EducationIconKey[] = [
    'faCode',
    'faLaptopCode',
    'faPersonChalkboard',
    'faPersonWalkingArrowRight',
];

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const stringOrEmpty = (value: unknown): string =>
    typeof value === 'string' ? value : '';

/** Preserve legacy paragraph strings as one bullet and normalize list data. */
export const normalizeEducationDescription = (value: unknown): string[] => {
    if (typeof value === 'string') return value ? [value] : [];
    if (!Array.isArray(value)) return value == null ? [] : [String(value)];

    return value.flatMap((item) => {
        if (typeof item === 'string') return item ? [item] : [];
        if (item == null) return [];
        return [typeof item === 'object' ? JSON.stringify(item) : String(item)];
    });
};

/** Validate fetched JSON and normalize legacy descriptions at the data boundary. */
export const normalizeEducationData = (value: unknown): Education[] => {
    if (!Array.isArray(value)) return [];

    return value.filter(isRecord).map((record, index) => ({
        id: typeof record.id === 'number' ? record.id : index,
        icon: educationIcons.includes(record.icon as EducationIconKey)
            ? (record.icon as EducationIconKey)
            : 'faCode',
        title: stringOrEmpty(record.title),
        company: stringOrEmpty(record.company),
        description: normalizeEducationDescription(record.description),
        date: stringOrEmpty(record.date),
    }));
};

