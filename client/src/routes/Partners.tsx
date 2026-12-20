import FixedImage from "../components/FixedImage"
import NavHeader from "../components/Header"
import PartnerCard from "../components/PartnerCardWIP";
import { H1 } from "../components/Text"
import { t } from "../stores/locale"

interface Partner {
    name: string;
    logo: string;
    //description?: string; Not used présentement
}

type PartnerTier = "officiel" | "diamant" | "platine" | "or" | "argent" | "bronze" | "autre";
type PartnerCardSize = "featured" | "large" | "medium" | "small" | "compact";

const Partners = () => {
    // Define the partner tiers and their respective logos
    const partners: Map<PartnerTier, Partner[]> = new Map();
    partners.set("diamant", [
    ]);
    partners.set("platine", [
    ]);
    partners.set("or", [
        { name: "Hatch", logo: "Hatch_couleur.png" },
        { name: "Pratt & Whitney", logo: "PrattWhitney_noir.png" },
        { name: "Ordre des ingénieurs du Québec (OIQ)", logo: "OIQ_noir.png"},
        { name: "Adria Power Systems", logo: "Adria_couleur.png" },
    ]);
    partners.set("argent", [
        { name: "BBA", logo: "BBA_couleur.png" },
        { name: "Stantec", logo: "Stantec_couleur.png" },
        { name: "Groupe ADF", logo: "ADF_couleur.png" },
        { name: "ExcelPro", logo: "ExcelPro_noir.png" },
    ]);
    partners.set("bronze", [
        { name: "Soucy", logo: "Soucy_couleur.png" },
        { name: "MDA", logo: "MDA_noir.png" },
        { name: "Micro Bird", logo: "MicroBird_3D_couleur.png" },
        { name: "Alto", logo: "Alto_couleur.png" },
    ]);
    partners.set("officiel", [
        { name: "Genium360", logo: "genium360.png"}
    ]);

    partners.set("autre", [
        { name: "UQAR", logo: "UQAR_couleur.png" },
        { name: "Fondation UQAR", logo: "FondationUQAR_couleur.png" },
        { name: "CREIQ", logo: "CREIQ_couleur.png" },
        { name: "RGEGR", logo: "RGEGR_couleur.png" },
    ]);

    const description: any = {
        "hatch.png": "Hatch",
        "oiq.png": "OIQ",
        "genium360.png": "Genium360"
    }

    // Order of tiers to display
    const tiers: PartnerTier[] = ["officiel", "diamant", "platine", "or", "argent", "bronze", "autre"]

    // Titles for each tier
    const tierTitles: Record<PartnerTier, string> = {
        diamant: "Partenaires Diamant",
        platine: "Partenaires Platine",
        or: "Partenaires Or",
        argent: "Partenaires Argent",
        bronze: "Partenaires Bronze",
        autre: "Partenaires",
        officiel: "Partenaires Officiel",
    }

    const tierPresentation: Record<PartnerTier, { cardSize: PartnerCardSize; headingSize: string }> = {
        officiel: { cardSize: "featured", headingSize: "text-3xl" },
        diamant: { cardSize: "large", headingSize: "text-3xl" },
        platine: { cardSize: "large", headingSize: "text-2xl" },
        or: { cardSize: "medium", headingSize: "text-2xl" },
        argent: { cardSize: "small", headingSize: "text-xl" },
        bronze: { cardSize: "small", headingSize: "text-xl" },
        autre: { cardSize: "compact", headingSize: "text-lg" },
    }

    return (
        <div class="flex w-full flex-col items-center justify-center z-20" style={{"color": "rgb(var(--primary-color))"}}>
            <NavHeader background={true}/>
            <FixedImage url="/banners/partner.jpg" height="28rem" bg_position="bg-[center_35%]">
                <h1 class="text-center font-futur text-6xl text-white z-10">
                    {t("partners")}
                </h1>
            </FixedImage>

            <div class="flex w-full flex-col items-center gap-4 px-16 z-10">
                <div class="mt-4 flex h-full w-full flex-row items-center justify-center gap-4 p-4 font-futur text-xl font-bold">
                    <a
                        href="/doc/Plan_de_partenariat_FR.pdf"
                        target="_blank"
                        class="rounded-xl p-4"
                        style={{"background-color": "rgb(var(--tertiary-color))", color: "white"}}
                    >
                        Plan de partenariat FR
                    </a>
                    <a
                        href="/doc/Partnership_plan_EN.pdf"
                        target="_blank"
                        class="rounded-xl p-4"
                        style={{"background-color": "rgb(var(--tertiary-color))", color: "white"}}
                    >
                        Partnership Plan EN
                    </a>
                </div>

                <H1>{t("partnersPage.header")}</H1>
                <div class="bg-[rgb(var(--primary-color))] h-2 w-1/2"></div>

                <div class="flex justify-center items-center w-full xl:w-3/5 flex-col justify-center gap-8 mb-8">
                    {tiers.map((tier) => (
                        <>{
                            // Only display the tier if there are partners in it
                            partners.get(tier) && partners.get(tier)!.length > 0 ? (
                                <div class="flex flex-col gap-4 items-center justify-center items-center">
                                    <h2 class={`${tierPresentation[tier].headingSize} font-bold`}>
                                        {tierTitles[tier]}
                                    </h2>
                                    <div class="flex flex-wrap gap-8 justify-center items-center">
                                        {partners.get(tier)?.map((partner: Partner) => (
                                            <PartnerCard 
                                            size={tierPresentation[tier].cardSize}
                                            img={"/partners/" + tier + "/" + partner.logo} 
                                            extra_classes=" tooltip" name={partner.name} 
                                            link={description[partner.logo] ? ("/partners/" + description[partner.logo]) : undefined}/>
                                        ))}
                                    </div>
                                </div>
                            ) : null
                        }</>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Partners
