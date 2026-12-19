import { categories } from "../games"
import { CategoryItem } from "./CategoryItem"

export function CategoryList() {
  return (
    // <section>
    //     <ul>{ Object.entries(categories).map( (category) => CategoryItem(title, games) ) }</ul>
    // </section>

    <section>
      <ul>
        {Object.entries(categories).map(([slug, category]) => (
          <CategoryItem key={slug} slug={slug} title={category.title}/>
        ))}
      </ul>
    </section>

  )
}