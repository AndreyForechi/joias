
import { Reveal } from "./Reveal";
export function InstagramSection() {
    return (
        <Reveal>
            <section className="py- px-5">
                <div className="max-w-7xl mx-auto text-center">

                    <div className="flex justify-center">
                        <img src="/instagram_logo.webp" alt="" className="w-13 h-13" />
                    </div>

                    <h2 className="text-4xl font-light mt-6 text-[#3A342F]">
                        Acompanhe a Gili Joias
                    </h2>

                    <p className="text-[#6F655D] mt-4">
                        Inspire-se com nossas coleções e novidades.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">

                        {[1, 2, 3, 4].map((item) => (
                            <img
                                key={item}
                                src={`https://picsum.photos/500?random=${item}`}
                                className="rounded-[28px] h-[220px] w-full object-cover"
                            />
                        ))}
                    </div>
                </div>
            </section>
        </Reveal>
    );
}

export default InstagramSection