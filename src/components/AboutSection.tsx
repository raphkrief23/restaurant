import kitchenFlambe from "@/assets/kitchen-flambe.png";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const AboutSection = () => {
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div
          ref={textRef}
          className={`transition-all duration-1000 ${textVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-body mb-4">
            Notre Histoire
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-8 leading-snug">
            La passion de la cuisine italienne
          </h2>
          <div className="space-y-4 text-muted-foreground font-light leading-relaxed">
            <p>
              Bienvenue dans notre Restaurant, un lieu où chaque plat raconte une histoire et où l'on se sent immédiatement chez soi. Dès l'entrée, l'ambiance chaleureuse vous enveloppe, bercée par les rires discrets et le doux murmure des conversations. En cuisine, une passion sincère se traduit par des arômes enivrants et des saveurs authentiques, issues de produits frais et sélectionnés avec soin.

Chaque assiette est le fruit d'un dévouement, préparée avec amour pour éveiller vos papilles et réconforter votre âme. Nous croyons que la cuisine est un art du partage, et c'est cette philosophie qui anime chaque recoin de notre établissement. Venez découvrir une table généreuse, où le plaisir de bien manger se conjugue avec la joie de se retrouver. Nous sommes impatients de vous accueillir.
            </p>
          </div>
        </div>
        <div
          ref={imgRef}
          className={`relative transition-all duration-1000 delay-200 ${imgVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
        >
          <div className="overflow-hidden group">
            <img
              src={kitchenFlambe}
              alt="Notre cuisine"
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              width={800}
              height={500}
            />
          </div>
          <div className="absolute -bottom-4 -left-4 w-full h-full border border-accent -z-10" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
