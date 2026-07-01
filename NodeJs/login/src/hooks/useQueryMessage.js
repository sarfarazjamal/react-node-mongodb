import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function useQueryMessage() {
    const [searchParams] = useSearchParams();

    return useMemo(() => {
        const success = searchParams.get('success');
        const error = searchParams.get('error');

        if (success) {
            return { text: success, type: 'success' };
        }

        if (error) {
            return { text: error, type: 'error' };
        }

        return { text: '', type: '' };
    }, [searchParams]);
}

export function useClearQueryMessage() {
    const [, setSearchParams] = useSearchParams();

    return () => {
        setSearchParams({});
    };
}
