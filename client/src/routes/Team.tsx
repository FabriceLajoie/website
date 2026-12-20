import Cards from "../components/Card"
import FixedImage from "../components/FixedImage"
import NavHeader from "../components/Header";
import { t, TranslationKey, useLocale } from "../stores/locale"
import { createEffect } from "solid-js";

interface Presidents {
    name: string;
    role: TranslationKey;
    image?: string;
    email?: string;
}

interface Director {
    name: string;
    role: TranslationKey;
    image?: string;
    competitions?: string[]; // TODO : Add flags to show different affiliations (duo senior, junior, etc.)
}

const Team = () => {
    // Get the current locale and make sure translations are loaded
    const locale = useLocale();

    createEffect(() => {
        // Forcing re-render when locale changes to ensure translations update (the hack to make the translations work needs this)
        console.log("Current locale:", locale);
    }, [locale]);
    
    let team : Presidents[] = [
        {
            name: "Louis-Xavier Leroueil",
            role: "roles.president",
            image: "/team/co/Louis-Xavier Leroueil - Président.jpg"
        },
        {
            name: "Mia Mercure",
            role: "roles.vicePresidentLogisticsF",
            image: "/team/co/Mia Mercure - VP Logistique UQAR.jpg",
        },
        {
            name: "Léonard Bertin",
            role: "roles.vicePresidentLogisticsMedia",
            image: "/team/co/Léonard Bertin - VP Logistique Axemedia.jpg",
        },        
        {
            name: "Dorian Morleghem",
            role: "roles.vicePresidentLogisticsShow",
            image: "/team/co/Dorian Morleghem - VP Logistique spectacle.jpg",
        },
        {
            name: "Pierre-Olivier Leroueil",
            role: "roles.vicePresidentCompetitions",
            image: "/team/co/Pierre-Olivier Leroueil - VP Compétition.jpg",
        },
        {
            name: "Mélina Mongrain",
            role: "roles.vicePresidentCommunicationsF",
            image: "/team/co/Mélina Mongrain - VP Communication.jpg",
        },
        {
            name: "Benjamin Ratté",
            role: "roles.vicePresidentPartnerships",
            image: "/team/co/Benjamin Ratté - VP Partenariat.jpg",
        },
        {
            name: "Clémence Beaulieu-Roberge",
            role: "roles.vicePresidentSocialConscienceF",
            image: "/team/co/Clémence Beaulieu-Roberge - VP Conscience sociale.jpg",
        },
        {
            name: "Céline Nicolas",
            role: "roles.treasurer",
            image: "/team/co/Céline Nicolas - VP Finance.jpg"
        },
        {
            name: "Yohan Lefebvre",
            role: "roles.adjtreasurer",
            image: "/team/co/Yohan Lefebvre - Adjoint aux finances.jpg"
        },
        {
            name:"Noémie Trahan",
            role: "roles.vpChief",
            image: "/team/co/Noémie Trahan - VP Chef.jpg",
        },
        {
            name:"Camille Pâquet",
            role: "roles.vpVolunteers",
            image: "/team/co/Camille Pâquet - VP Bénévole.jpg",
        },
    ]

    const director: Director[] = [

        {
            name: "Vincent Lévesque",
            role: "roles.directorSenior",
            image: "Vincent Lévesque - Directeur Conception senior.jpg",
        },
        {
            name: "Xavier Ouellet",
            role: "roles.directorSenior",
            image: "Xavier Ouellet - Directeur Conception senior.jpg",
        },
        {
            name: "Florent Nicole",
            role: "roles.directorSenior",
            image: "Florent Nicole - Directeur Conception senior.jpg",
        },
        {
            name: "Émily St-Onge",
            role: "roles.directorJuniorF",
            image: "Émily St-Onge - Directrice Conception junior.jpg",
        },
        {
            name: "Charles-Antoine April",
            role: "roles.directorJunior",
            image: "Charles-Antoine April - Directeur Conception junior.jpg",
        },
        {
            name: "Frédéric Caron",
            role: "roles.directorJunior",
            image: "Frédéric Caron - Directeur Conception junior.jpg",
        },
        {
            name: "Alexandre Gagnon",
            role: "roles.directorDebate",
            image: "Alexandre Gagnon - Directeur Débats oratoires.png",
        },
        {
            name: "Marilou Dallaire",
            role: "roles.directorReengineeringF",
            image: "Marilou Dallaire - Directrice Réingénierie.jpg",
        },
        {
            name: "Nicolas-Angelo Colangelo",
            role: "roles.directorReengineering",
            image: "Nicolas-Angelo Colangelo - Directeur Réingénierie.jpg",
        },
        {
            name: "Tom Lagarde",
            role: "roles.directorConsultingEngineering",
            image: "Tom Lagarde - Directeur Génie-conseil.jpg",
        },
        {
            name: "Maxime Goulet",
            role: "roles.directorConsultingEngineering",
            image: "Maxime Goulet - Directeur Génie-conseil.jpg",
        },
        {
            name: "Jules Labreche",
            role: "roles.directorScientificCommunication",
            image: "Jules Labreche - Directeur Communication scientifique.jpg",
        },
        {
            name: "Jonathan Bouchard",
            role: "roles.directorProgramming",
            image: "Jonathan Bouchard - Directeur Programmation.jpg",
        },
        {
            name: "Vincent Laferrière",
            role: "roles.directorProgramming",
            image: "Vincent Laferrière - Directeur Programmation.png",
        },
        {
            name: "Jean-Frederic Gauron",
            role: "roles.directorProgramming",
            image: "Jean-Frederic Gauron - Directeur Programmation.jpg",
        },
        {
            name: "Alexandre Ondet",
            role: "roles.directorProgramming",
            image: "Alexandre Ondet - Directeur Programmation.jpg",
        },
        {
            name: "Isabelle Crépeau",
            role: "roles.directorInnovativeDesignF",
            image: "Isabelle Crépeau - Directrice Conception innovatrice.jpg",
        },
        {
            name: "Irenka van der Star",
            role: "roles.directorGraduateStudiesF",
            image: "Irenka van der Star - Directrice Cycle supérieur.jpg",
        },
        {
            name: "Charles-Olivier Faucher",
            role: "roles.directorPuzzleHero",
            image: "Charles-Olivier Faucher - Directeur Puzzle Hero.jpg",
        },
        {
            name: "Guillaume Langlois",
            role: "roles.directorPuzzleHero",
            image: "Guillaume Langlois - Directeur Puzzle Hero.png",
        },
        {
            name: "Rémi Drouin",
            role: "roles.directorDiscord",
            image: "Rémi Drouin - Directeur Discord.jpg",
        },
        {
            name: "Fabrice Lajoie",
            role: "roles.directorWebsite",
            image: "Fabrice Lajoie - Directeur Site.jpg",
        },
    ]

    return (
        <div class="flex w-full flex-col items-center justify-center">
            <NavHeader background={true}/>
            <FixedImage url="/banners/team.jpg" height="40rem" bg_position="top">
                <h1 class="text-center font-futur text-6xl text-white">
                    {t("team")}
                </h1>
            </FixedImage>
            <div class="-mt-20 font-futur text-xl font-bold">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-12 sm:px-48 mx-auto pb-4">
                    {team.map((member) => {
                        return (
                            <Cards small={true} img={member.image ? member.image : "logo.png"}>
                                
                                <h2>{member.name}</h2>
                                <p>{t(member.role)}</p>
                                {/* The cast above isnt pretty but it works */}
                                {member.email ? <a href={"mailto:" + member.email} class="text-emerald-500 hover:underline">{member.email}</a> : null}
                            </Cards>
                        )
                    })}
                </div>
                <div class="w-1/2 h-1 bg-black mx-auto my-4"></div>
                <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 p-4 px-12">
                    {director.map((member) => {
                        return (
                            <Cards img={member.image ? ("/team/directeur/" + member.image) : "logo.png"}>
                                <h2>{member.name}</h2>
                                <p>{t(member.role)}</p>
                                {/* The cast above isnt pretty but it works */}
                            </Cards>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Team
