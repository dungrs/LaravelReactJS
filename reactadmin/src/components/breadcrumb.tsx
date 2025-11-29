import { useActiveBreadcrumb } from "@/helpers/MyHelper"

const Breadcrumb = () => {
    const { activeItem, activeLink } = useActiveBreadcrumb();

    return (
        <div className="flex flex-col gap-2 py-4 md:flex-row md:items-center print:hidden">
            <div className="grow">
                <h5 className="text-16">{activeLink?.title || "Dashboard"}</h5>
            </div>
            <ul className="flex items-center gap-2 text-sm font-normal shrink-0">
                {activeItem && (
                    <li className="relative before:content-['\ea54'] before:font-remix ltr:before:-right-1 rtl:before:-left-1  before:absolute before:text-[18px] before:-top-[3px] ltr:pr-4 rtl:pl-4 before:text-slate-400 dark:text-zink-200">
                        <a href="#!" className="text-slate-400 dark:text-zink-200">{activeItem.label}</a>
                    </li>
                )}
                {activeLink && (
                    <li className="text-slate-700 dark:text-zink-100">
                        {activeLink.title}
                    </li>
                )}
            </ul>
        </div>
    )
}   

export default Breadcrumb