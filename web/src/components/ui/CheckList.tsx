export function CheckList({ items }: { items: string[] }) {
  return (
    <ul role="list" className="flex flex-col">
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="relative border-b border-line py-3.5 pl-8 text-base font-light text-soft before:absolute before:top-[1.375rem] before:left-1 before:h-1.5 before:w-3 before:-rotate-45 before:border-b before:border-l before:border-accent before:content-['']"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
