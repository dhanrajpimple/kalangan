import CategoryView, { categoryMetadata } from '@/components/CategoryView';
import { getCategoryPage } from '@/config/categoryPages';

const page = getCategoryPage('saraswati-frames');

export const metadata = categoryMetadata(page);

export default function Page() {
    return <CategoryView page={page} />;
}
