import {useTranslation} from 'react-i18next';

type PluralNoun = 'exercises' | 'sets' | 'repetitions' | 'others';

// Hermes nie ma Intl.PluralRules, więc wbudowana odmiana i18next nie działa poprawnie dla polskiego.
const getPluralForm = (count: number, language: string) => {
    if (count === 1) return 'One';
    if (language !== 'pl') return 'Many';
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    const isFew = lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14);
    return isFew ? 'Few' : 'Many';
};

export function usePluralNoun() {
    const {t, i18n} = useTranslation();

    return (noun: PluralNoun, count: number) => t(`${noun}${getPluralForm(count, i18n.language)}`);
}

export function usePlural() {
    const pluralNoun = usePluralNoun();

    return (noun: PluralNoun, count: number) => `${count} ${pluralNoun(noun, count)}`;
}
