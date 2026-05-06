function Section2()
{
    return(
        <section className="w-full py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-3 items-center mb-10">
                {/* <!-- Column 1: Empty placeholder to push the center --> */}
                <div></div>

                {/* <!-- Column 2: Centered Heading --> */}
                <h3 className="text-gray-900 text-center">Popular Categories</h3>
            </div>

            <div id="category-grid" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            </div>

        </div>
    </section>
    )
}

export default Section2;