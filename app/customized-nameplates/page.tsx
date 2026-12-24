import CategoryView, { categoryMetadata } from '@/components/CategoryView';
import { getCategoryPage } from '@/config/categoryPages';

const page = getCategoryPage('customized-nameplates');

export const metadata = categoryMetadata(page);

export default function Page() {
    return <CategoryView page={page} />;
}
