import CategoriesSection from "../sections/categories-section";
import { ResultsSections } from "../sections/results-sections";

type Props = {
  query: string | undefined;
  categoryId: string | undefined;
};

export default function SearchView({ categoryId, query }: Props) {
  return (
    <div className="max-w-[1300px] mx-auto mb-10 flex flex-col gap-y-6 px-4 pt-2.5">
      <CategoriesSection categoryId={categoryId} />
      <ResultsSections query={query} categoryId={categoryId} />
    </div>
  );
}
