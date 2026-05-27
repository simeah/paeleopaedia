// Creature Data for Paleopaedia
// 25 Prehistoric Creatures with full descriptions

const CREATURES = [
    // ==================== PALEOZOIC ERA ====================
    {
        id: 'trilobite',
        name: 'Trilobite',
        scientificName: 'Trilobita (Class)',
        commonName: 'Trilobite',
        period: 'cambrian',
        era: 'Paleozoic',
        years: '521 - 252 million years ago',
        diet: 'Omnivore/Detritivore',
        length: '1 - 70 cm',
        weight: 'Up to 4.5 kg',
        location: 'Worldwide (marine)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Elrathia_kingii_growth_series.jpg',
        imageCaption: 'Fossil of Koneprusia brutoni trilobite',
        description: `Trilobites are a group of extinct marine arthropods that first appeared in the Early Cambrian period, about 521 million years ago. They are among the most successful of all early animals, surviving for over 270 million years before going extinct at the end of the Permian period.

These remarkable creatures are named for their distinctive three-lobed body plan: a central axial lobe flanked by two pleural lobes. Their exoskeletons were composed of calcite, which allowed them to fossilize exceptionally well, making them one of the most abundant fossil groups known to science.

Trilobites exhibited incredible diversity, with over 20,000 described species. They ranged in size from just a few millimeters to over 70 centimeters. Most were benthic, living on or near the ocean floor, where they scavenged for food, though some species were active swimmers or burrowers.

Their compound eyes were among the first sophisticated visual systems to evolve, with some species having thousands of individual lenses. These eyes were made of clear calcite crystals, a unique adaptation in the animal kingdom.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Arthropoda',
            class: 'Trilobita',
            orders: '10 orders',
            families: '150+ families',
            genera: '5,000+',
            species: '20,000+'
        }
    },
    {
        id: 'anomalocaris',
        name: 'Anomalocaris',
        scientificName: 'Anomalocaris canadensis',
        commonName: 'Anomalocaris',
        period: 'cambrian',
        era: 'Paleozoic',
        years: '515 - 505 million years ago',
        diet: 'Carnivore',
        length: 'Up to 1 meter',
        weight: 'Unknown (estimated several kg)',
        location: 'Canada, China, Australia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Anomalocaris_canadensis.png',
        imageCaption: 'Artistic reconstruction of Anomalocaris',
        description: `Anomalocaris, meaning "abnormal shrimp," was the apex predator of the Cambrian seas and one of the earliest known large predatory animals. At up to one meter in length, it was a giant compared to most other creatures of its time, which rarely exceeded a few centimeters.

This remarkable creature had a unique body plan unlike any modern animal. Its most distinctive features were two large, segmented frontal appendages used to grasp prey and bring it to its circular, pineapple-slice-shaped mouth. The mouth was lined with tooth-like plates that could crush the hard shells of trilobites and other prey.

Anomalocaris had large compound eyes mounted on stalks, giving it excellent vision for hunting. Its flattened body was propelled through the water by a series of flexible lobes along its sides, allowing it to be an agile swimmer despite its size.

Fossils of Anomalocaris were initially so bizarre that different body parts were classified as separate organisms. The frontal appendages were thought to be shrimp bodies, the mouth was classified as a jellyfish, and the body was considered a sea cucumber. It wasn't until 1985 that these parts were recognized as belonging to a single animal.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Arthropoda',
            class: 'Dinocaridida',
            order: 'Radiodonta',
            family: 'Anomalocarididae',
            genus: 'Anomalocaris',
            species: 'A. canadensis'
        }
    },
    {
        id: 'dunkleosteus',
        name: 'Dunkleosteus',
        scientificName: 'Dunkleosteus terrelli',
        commonName: 'Dunkleosteus',
        period: 'devonian',
        era: 'Paleozoic',
        years: '382 - 358 million years ago',
        diet: 'Carnivore',
        length: '6 - 10 meters',
        weight: '1 - 4 tonnes',
        location: 'North America, Europe, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Dunkleosteus_BW.jpg',
        imageCaption: 'Fossil skull of Dunkleosteus terrelli',
        description: `Dunkleosteus was one of the largest and most fearsome predators of the Devonian period, often called the "Age of Fishes." This massive armored fish could reach lengths of up to 10 meters and weigh as much as 4 tonnes, making it one of the largest fish ever to exist.

Unlike modern fish, Dunkleosteus was a placoderm, an extinct class of armored fish. Its head and thorax were covered in thick, bony armor plates that provided excellent protection from other predators. Despite this heavy armor, Dunkleosteus was likely a powerful and reasonably fast swimmer.

Instead of teeth, Dunkleosteus had sharp, self-sharpening bony plates that formed a beak-like structure. Studies of the jaw mechanics suggest it had one of the most powerful bites of any fish, capable of generating forces exceeding 5,000 newtons at the tip. This bite force allowed it to crush the armored shells of other placoderms and any other prey it encountered.

Dunkleosteus was likely an apex predator in its ecosystem, feeding on sharks, other placoderms, ammonites, and anything else it could catch. Some specimens show evidence of cannibalism, suggesting they would prey on smaller members of their own species.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Placodermi',
            order: 'Arthrodira',
            family: 'Dunkleosteidae',
            genus: 'Dunkleosteus',
            species: 'D. terrelli'
        }
    },
    {
        id: 'tiktaalik',
        name: 'Tiktaalik',
        scientificName: 'Tiktaalik roseae',
        commonName: 'Tiktaalik',
        period: 'devonian',
        era: 'Paleozoic',
        years: '375 million years ago',
        diet: 'Carnivore',
        length: 'Up to 2.7 meters',
        weight: 'Unknown (estimated 50-100 kg)',
        location: 'Arctic Canada (Ellesmere Island)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Tiktaalik_BW.jpg',
        imageCaption: 'Life restoration of Tiktaalik roseae',
        description: `Tiktaalik is one of the most significant transitional fossils ever discovered, representing a crucial link between fish and the first four-legged land animals (tetrapods). Its name comes from the Inuktitut word for "large freshwater fish."

Discovered in 2004 on Ellesmere Island in Arctic Canada, Tiktaalik displays a remarkable mix of fish and tetrapod characteristics. Like a fish, it had scales, fins, and gills. However, it also possessed features typically associated with land animals: a flattened head, a neck capable of independent movement, robust ribs, and most remarkably, fins with wrist-like joints and finger-like bones.

These limb-like fins could support the animal's weight and may have allowed Tiktaalik to prop itself up in shallow water or even venture briefly onto land. The ability to do "push-ups" would have been useful in murky, vegetation-choked waters where the animal lived.

Tiktaalik's eyes were positioned on top of its flat head, similar to a crocodile, suggesting it was a lurking predator that ambushed prey from below the water's surface. It had sharp teeth and could likely breathe both through gills and by gulping air.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Sarcopterygii',
            order: 'Elpistostegalia',
            family: 'Elpistostegidae',
            genus: 'Tiktaalik',
            species: 'T. roseae'
        }
    },
    {
        id: 'arthropleura',
        name: 'Arthropleura',
        scientificName: 'Arthropleura armata',
        commonName: 'Giant Millipede',
        period: 'carboniferous',
        era: 'Paleozoic',
        years: '315 - 299 million years ago',
        diet: 'Herbivore/Detritivore',
        length: 'Up to 2.5 meters',
        weight: 'Up to 50 kg',
        location: 'North America, Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Arthropleura_armata.jpg',
        imageCaption: 'Model reconstruction of Arthropleura',
        description: `Arthropleura was the largest known land invertebrate of all time. This giant millipede-like creature could reach lengths of up to 2.5 meters and weigh as much as 50 kilograms, making it larger than any arthropod alive today.

Living during the Carboniferous period, Arthropleura thrived in the vast swampy forests that covered much of the Earth at this time. The atmosphere during this period contained significantly higher oxygen levels than today—around 35% compared to our current 21%—which likely enabled arthropods to grow to enormous sizes.

Despite its fearsome appearance, Arthropleura was almost certainly a peaceful herbivore or detritivore, feeding on decaying plant matter on the forest floor. Its body was composed of approximately 30 segments, each bearing a pair of legs. Trackways attributed to Arthropleura show it could move surprisingly quickly across the forest floor.

Fossils of Arthropleura are relatively rare, as the animal lacked heavily mineralized body parts. Most specimens are fragmentary, consisting of isolated body segments. However, trackway fossils are more common and have been found at numerous sites across North America and Europe.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Arthropoda',
            class: 'Diplopoda',
            order: 'Arthropleurida',
            family: 'Arthropleuridae',
            genus: 'Arthropleura',
            species: 'A. armata'
        }
    },
    {
        id: 'dimetrodon',
        name: 'Dimetrodon',
        scientificName: 'Dimetrodon grandis',
        commonName: 'Dimetrodon',
        period: 'permian',
        era: 'Paleozoic',
        years: '295 - 272 million years ago',
        diet: 'Carnivore',
        length: '1.7 - 4.6 meters',
        weight: '28 - 250 kg',
        location: 'North America, Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Dimetrodon_BW.jpg',
        imageCaption: 'Skeleton of Dimetrodon grandis',
        description: `Dimetrodon is one of the most recognizable prehistoric animals, famous for the large sail-like structure on its back. Despite often being depicted alongside dinosaurs, Dimetrodon lived during the Permian period, approximately 40 million years before the first dinosaurs evolved.

Surprisingly, Dimetrodon was not a dinosaur or even a reptile in the traditional sense. It was a synapsid, making it more closely related to mammals than to dinosaurs or modern reptiles. Synapsids are characterized by having a single temporal opening in the skull behind each eye, a feature shared with all mammals.

The most distinctive feature of Dimetrodon was its tall dorsal sail, formed by elongated vertebral spines connected by a web of skin. The exact function of this sail is debated, but it likely served multiple purposes: thermoregulation (absorbing heat in the morning and dissipating it during hot periods), species recognition, and sexual display.

Dimetrodon was the apex predator of its ecosystem, with powerful jaws lined with two different types of teeth (hence its name, meaning "two measures of teeth"): sharp incisors at the front for gripping prey and serrated teeth further back for slicing flesh.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            clade: 'Synapsida',
            order: 'Pelycosauria',
            family: 'Sphenacodontidae',
            genus: 'Dimetrodon',
            species: 'D. grandis'
        }
    },

    // ==================== MESOZOIC ERA ====================
    {
        id: 'tyrannosaurus-rex',
        name: 'Tyrannosaurus rex',
        scientificName: 'Tyrannosaurus rex',
        commonName: 'T. rex',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '68 - 66 million years ago',
        diet: 'Carnivore',
        length: '12 - 13 meters',
        weight: '8,000 - 14,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Tyrannosaurus_Rex_at_the_Field_Museum_of_Natural_History%2C_Chicago%2C_Illinois%2C_2010.jpg',
        imageCaption: 'Skeleton of Tyrannosaurus rex (holotype specimen)',
        description: `Tyrannosaurus rex, commonly known as T. rex, is perhaps the most famous dinosaur of all time. This massive theropod was one of the largest land predators ever to exist, living during the very end of the Cretaceous period, just before the mass extinction that ended the age of dinosaurs.

T. rex was a formidable predator, with a massive skull measuring up to 1.5 meters long. Its jaws were lined with approximately 60 serrated teeth, some as long as 30 centimeters including the root. Studies of bite marks on fossil bones indicate T. rex had one of the strongest bites of any land animal ever, capable of crushing bone.

Despite its fearsome reputation, T. rex had famously tiny arms, each only about one meter long. These arms were nonetheless quite muscular and may have been used to help the animal rise from a prone position or to grip struggling prey.

Recent research suggests T. rex may have been covered in primitive feathers, at least during part of its life. It likely had excellent senses, with forward-facing eyes providing binocular vision and a brain well-developed in areas associated with smell. T. rex could probably run at speeds of around 20 km/h, though estimates vary.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Tyrannosauridae',
            genus: 'Tyrannosaurus',
            species: 'T. rex'
        }
    },
    {
        id: 'velociraptor',
        name: 'Velociraptor',
        scientificName: 'Velociraptor mongoliensis',
        commonName: 'Velociraptor',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '75 - 71 million years ago',
        diet: 'Carnivore',
        length: '1.5 - 2 meters',
        weight: '15 - 20 kg',
        location: 'Mongolia, China',
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Velociraptor_Restoration.png',
        imageCaption: 'Skeletal reconstruction of Velociraptor',
        description: `Velociraptor, meaning "swift thief," was a small dromaeosaurid dinosaur that lived in what is now Mongolia during the Late Cretaceous period. While popularized in films as human-sized predators, real Velociraptors were actually about the size of a turkey.

Despite its small size, Velociraptor was a capable predator. Its most distinctive weapon was a large, sickle-shaped claw on the second toe of each foot, which could reach 6.5 centimeters along the outer edge. Contrary to popular depictions of this claw slashing prey, recent studies suggest it was more likely used as a piercing weapon to target vital areas.

One of the most compelling pieces of evidence that dinosaurs had feathers comes from Velociraptor. A specimen discovered in 2007 showed quill knobs on the forearm bones—the attachment points for feathers seen in modern birds. This confirms Velociraptor was covered in feathers, though it could not fly.

The famous "Fighting Dinosaurs" fossil, discovered in Mongolia in 1971, preserves a Velociraptor locked in combat with a Protoceratops, providing a remarkable snapshot of predator-prey interaction frozen in time for 74 million years.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Dromaeosauridae',
            genus: 'Velociraptor',
            species: 'V. mongoliensis'
        }
    },
    {
        id: 'triceratops',
        name: 'Triceratops',
        scientificName: 'Triceratops horridus',
        commonName: 'Triceratops',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '68 - 66 million years ago',
        diet: 'Herbivore',
        length: '8 - 9 meters',
        weight: '6,000 - 12,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Triceratops_BW.jpg',
        imageCaption: 'Mounted Triceratops skeleton',
        description: `Triceratops, meaning "three-horned face," is one of the most recognizable dinosaurs, known for its three facial horns and large bony frill. It lived during the very end of the Cretaceous period and was one of the last non-avian dinosaurs to exist before the mass extinction.

This massive herbivore could reach lengths of up to 9 meters and weigh as much as 12 tonnes. Its most distinctive features were its two long brow horns, which could reach over one meter in length, and a shorter nose horn. The large frill extending from the back of its skull may have served multiple purposes: protection for the neck, temperature regulation, species recognition, and display during mating.

Triceratops had a parrot-like beak used for cropping vegetation, backed by hundreds of teeth arranged in groups called batteries. These batteries allowed continuous replacement of worn teeth and were highly effective for processing tough plant material.

Fossil evidence suggests Triceratops may have engaged in combat with Tyrannosaurus rex. Several Triceratops specimens show healed bite marks matching T. rex teeth, and some T. rex bones show wounds consistent with horn impacts. These two iconic dinosaurs shared the same habitat and were likely adversaries.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Ceratopsidae',
            genus: 'Triceratops',
            species: 'T. horridus'
        }
    },
    {
        id: 'brachiosaurus',
        name: 'Brachiosaurus',
        scientificName: 'Brachiosaurus altithorax',
        commonName: 'Brachiosaurus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '154 - 150 million years ago',
        diet: 'Herbivore',
        length: '18 - 22 meters',
        weight: '28,000 - 58,000 kg',
        location: 'North America, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Brachiosaurus_DB.jpg',
        imageCaption: 'Artistic reconstruction of Brachiosaurus',
        description: `Brachiosaurus was one of the tallest and largest dinosaurs known, a massive sauropod that lived during the Late Jurassic period. Its name, meaning "arm lizard," refers to its unusual proportions: unlike most sauropods, its front legs were longer than its hind legs, giving it a giraffe-like posture.

This distinctive body plan allowed Brachiosaurus to hold its head at heights of 12-13 meters above the ground, enabling it to browse on vegetation that was inaccessible to other herbivores. Its long neck contained vertebrae that were both elongated and lightened by air sacs connected to its respiratory system.

Brachiosaurus was an enormous animal, with estimates suggesting it could weigh up to 58 tonnes—roughly equivalent to 10 African elephants. Despite its massive size, its relatively small head and peg-like teeth suggest it was a selective feeder, carefully choosing the most nutritious parts of plants rather than bulk-feeding.

The first Brachiosaurus specimen was discovered in 1900 in Colorado. For decades, it was displayed at the Field Museum in Chicago before being moved to O'Hare International Airport. It remains one of the most iconic and recognizable dinosaurs.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Brachiosauridae',
            genus: 'Brachiosaurus',
            species: 'B. altithorax'
        }
    },
    {
        id: 'stegosaurus',
        name: 'Stegosaurus',
        scientificName: 'Stegosaurus stenops',
        commonName: 'Stegosaurus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '155 - 150 million years ago',
        diet: 'Herbivore',
        length: '9 meters',
        weight: '5,000 - 7,000 kg',
        location: 'North America, Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Stegosaurus_stenops_Life_Restoration.png',
        imageCaption: 'Life restoration of Stegosaurus stenops',
        description: `Stegosaurus is one of the most distinctive dinosaurs, instantly recognizable by the double row of large, kite-shaped plates along its back and the four sharp spikes on its tail. This iconic herbivore lived during the Late Jurassic period in what is now North America and Europe.

The function of Stegosaurus's back plates has been debated for over a century. Current research suggests they served primarily for thermoregulation (the plates were covered in blood vessels and could dissipate or absorb heat) and for display to attract mates or intimidate rivals. They were too fragile to provide effective defense.

For defense, Stegosaurus relied on its "thagomizer"—a term coined by cartoonist Gary Larson and now used by paleontologists—the cluster of four tail spikes that could reach 60-90 centimeters in length. Fossil evidence shows these spikes were formidable weapons: one Allosaurus vertebra shows a puncture wound matching a Stegosaurus spike.

Despite its large body, Stegosaurus had a remarkably small brain, roughly the size of a walnut. This led to the popular myth that it had a "second brain" in its hip region, but this cavity actually housed a glycogen body, a structure found in many animals.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Stegosauridae',
            genus: 'Stegosaurus',
            species: 'S. stenops'
        }
    },
    {
        id: 'spinosaurus',
        name: 'Spinosaurus',
        scientificName: 'Spinosaurus aegyptiacus',
        commonName: 'Spinosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '99 - 93 million years ago',
        diet: 'Carnivore (primarily fish)',
        length: '12 - 18 meters',
        weight: '7,000 - 20,000 kg',
        location: 'North Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Spinosaurus_aegyptiacus.png',
        imageCaption: 'Reconstruction of Spinosaurus as a semi-aquatic predator',
        description: `Spinosaurus was likely the largest carnivorous dinosaur ever to exist, potentially exceeding even Tyrannosaurus rex in length. This remarkable theropod is distinguished by the enormous sail on its back, formed by neural spines that could reach 1.65 meters in height.

Recent discoveries have revolutionized our understanding of Spinosaurus. It was not a typical land-dwelling predator but rather a semi-aquatic animal adapted for hunting in rivers and coastal waters. Its crocodile-like snout, conical teeth, and retracted nostrils were adaptations for catching fish, which likely formed the bulk of its diet.

In 2020, the discovery of a paddle-like tail confirmed Spinosaurus was well-adapted for swimming—the first known swimming dinosaur. Its dense bones, similar to those of penguins and hippos, would have helped it stay submerged. Short hind legs and large, possibly webbed feet further supported an aquatic lifestyle.

The original Spinosaurus fossils, discovered in Egypt in 1912, were destroyed during World War II bombing. For decades, the animal was known only from drawings and descriptions. New specimens discovered in Morocco since the 1990s have allowed paleontologists to reconstruct this bizarre and fascinating predator.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Spinosauridae',
            genus: 'Spinosaurus',
            species: 'S. aegyptiacus'
        }
    },
    {
        id: 'pteranodon',
        name: 'Pteranodon',
        scientificName: 'Pteranodon longiceps',
        commonName: 'Pteranodon',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '86 - 84 million years ago',
        diet: 'Carnivore (fish)',
        length: '1.8 meters (body)',
        weight: '20 - 93 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Pteranodon-longiceps_jconway.jpg/800px-Pteranodon-longiceps_jconway.jpg',
        imageCaption: 'Life restoration of Pteranodon longiceps',
        wingspan: '5.6 - 7.5 meters',
        description: `Pteranodon was one of the largest pterosaurs, the flying reptiles that dominated the skies during the Mesozoic era. With wingspans reaching over 7 meters, Pteranodon was among the largest animals ever to fly, though it was not a dinosaur—pterosaurs were a separate group of reptiles.

The most distinctive feature of Pteranodon was its large, backward-pointing cranial crest. The crest varied significantly between individuals and sexes, with males having much larger crests. It likely served as a display structure for attracting mates and may also have acted as a counterbalance to the long, toothless beak.

Unlike earlier pterosaurs, Pteranodon was completely toothless—its name means "wing without tooth." It likely fed on fish, scooping them from the surface of the Western Interior Seaway that covered much of central North America during the Late Cretaceous. A throat pouch similar to a pelican's may have helped it store and transport fish.

Pteranodon was one of the first pterosaurs discovered in America and is one of the most studied. Over 1,100 specimens have been found, providing detailed information about its growth, sexual dimorphism, and ecology. This makes it one of the best-understood pterosaurs.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Pterosauria',
            family: 'Pteranodontidae',
            genus: 'Pteranodon',
            species: 'P. longiceps'
        }
    },
    {
        id: 'ankylosaurus',
        name: 'Ankylosaurus',
        scientificName: 'Ankylosaurus magniventris',
        commonName: 'Ankylosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '68 - 66 million years ago',
        diet: 'Herbivore',
        length: '6 - 8 meters',
        weight: '4,800 - 8,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Ankylosaurus_magniventris_reconstruction.png/800px-Ankylosaurus_magniventris_reconstruction.png',
        imageCaption: 'Reconstruction of Ankylosaurus magniventris',
        description: `Ankylosaurus was a heavily armored dinosaur, often called a "living tank." It was the largest and last of the ankylosaurs, living at the very end of the Cretaceous period alongside Tyrannosaurus rex and Triceratops. Its name means "fused lizard," referring to the fusion of many bones in its skull and body.

The entire upper surface of Ankylosaurus was protected by thick, bony plates called osteoderms, embedded in the skin. These ranged from small nodules to large plates, and even the eyelids had bony protection. This armor made Ankylosaurus nearly impervious to attack from above.

Its most formidable weapon was its tail club—a massive bony knob formed from fused osteoderms at the end of a stiffened tail. Studies estimate this club could swing with enough force to shatter bone, making it an effective deterrent against even the largest predators. An attacking T. rex risked having its legs broken.

Despite its impressive defenses, Ankylosaurus had a relatively simple life as a low-browsing herbivore. Its small, leaf-shaped teeth were suitable for cropping soft vegetation. A large gut chamber suggests it may have relied on fermentation to digest plant material, similar to modern herbivores.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Ankylosauridae',
            genus: 'Ankylosaurus',
            species: 'A. magniventris'
        }
    },
    {
        id: 'diplodocus',
        name: 'Diplodocus',
        scientificName: 'Diplodocus carnegii',
        commonName: 'Diplodocus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '154 - 152 million years ago',
        diet: 'Herbivore',
        length: '24 - 26 meters',
        weight: '11,000 - 17,600 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Diplodocus_carnegii.jpg/800px-Diplodocus_carnegii.jpg',
        imageCaption: 'Cast of Diplodocus carnegii skeleton',
        description: `Diplodocus was one of the longest dinosaurs ever discovered, a massive sauropod that could reach lengths of 26 meters or more. Its name, meaning "double beam," refers to the distinctive chevron bones on the underside of its tail, which were thought to provide support and protection.

Unlike its relative Brachiosaurus, Diplodocus had a more horizontal posture with its neck held roughly parallel to the ground. Its extremely long tail, which contained about 80 vertebrae, may have been used as a whip-like weapon capable of creating supersonic cracks to deter predators.

Diplodocus had a remarkably small, elongated skull with peg-like teeth only at the front of the jaws. It likely fed by raking leaves from branches rather than chewing, processing food through gastroliths (swallowed stones) in its stomach. Computer modeling suggests it could sweep its neck in wide arcs to cover large feeding areas without moving its body.

The most famous Diplodocus specimen, known as "Dippy," was cast and copies sent to museums worldwide by steel magnate Andrew Carnegie in the early 1900s. This made Diplodocus one of the most recognizable dinosaurs and helped spark global interest in paleontology.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Diplodocidae',
            genus: 'Diplodocus',
            species: 'D. carnegii'
        }
    },
    {
        id: 'allosaurus',
        name: 'Allosaurus',
        scientificName: 'Allosaurus fragilis',
        commonName: 'Allosaurus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '155 - 150 million years ago',
        diet: 'Carnivore',
        length: '8.5 - 12 meters',
        weight: '1,500 - 2,000 kg',
        location: 'North America, Europe, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Allosaurus_SDNHM.jpg/800px-Allosaurus_SDNHM.jpg',
        imageCaption: 'Mounted Allosaurus skeleton',
        description: `Allosaurus was the apex predator of the Late Jurassic period, a large theropod dinosaur that preyed on the massive sauropods and stegosaurs of its time. Its name means "different lizard," referring to its distinctive concave vertebrae.

This powerful predator could reach lengths of 12 meters and was built for hunting large prey. Its skull was large but relatively lightweight, with numerous openings that reduced weight while maintaining strength. The skull could flex slightly, allowing Allosaurus to open its jaws exceptionally wide.

Rather than delivering crushing bites like T. rex, Allosaurus likely used a "hatchet attack" strategy. Studies of its skull mechanics suggest it would drive its upper jaw down into prey like an axe, using powerful neck muscles. Its arms were longer and more powerful than those of T. rex, with three-fingered hands bearing large claws for gripping prey.

The Cleveland-Lloyd Dinosaur Quarry in Utah has produced an extraordinary concentration of Allosaurus bones—over 46 individuals. This site may represent a predator trap where Allosaurus became mired while attempting to feed on trapped herbivores. This abundance of specimens makes Allosaurus one of the best-studied theropod dinosaurs.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Allosauridae',
            genus: 'Allosaurus',
            species: 'A. fragilis'
        }
    },
    {
        id: 'ichthyosaurus',
        name: 'Ichthyosaurus',
        scientificName: 'Ichthyosaurus communis',
        commonName: 'Fish Lizard',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '199 - 189 million years ago',
        diet: 'Carnivore (fish, squid)',
        length: '2 - 3 meters',
        weight: '90 - 170 kg',
        location: 'Europe (especially England)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Ichthyosaurus_communis_2.jpg/800px-Ichthyosaurus_communis_2.jpg',
        imageCaption: 'Fossil of Ichthyosaurus communis',
        description: `Ichthyosaurus was a marine reptile that lived during the Early Jurassic period. Despite its remarkably dolphin-like appearance, it was not related to dolphins or any fish—it was a reptile that independently evolved a streamlined body shape perfectly adapted for life in the ocean.

This convergent evolution with dolphins is one of the best examples in the fossil record. Ichthyosaurus had a dorsal fin, a crescent-shaped tail fin (with the vertebrae supporting the lower lobe, unlike fish), and paddle-like flippers. It was an air-breathing reptile that gave birth to live young, with several fossils preserving mothers with embryos or in the act of giving birth.

Ichthyosaurus was first discovered by Mary Anning, a pioneering fossil hunter who found the first complete specimen in the cliffs of Lyme Regis, England, in 1811 when she was just 12 years old. Her discoveries of Ichthyosaurus and other marine reptiles fundamentally changed scientific understanding of prehistoric life.

With its large eyes (among the largest relative to body size of any vertebrate), Ichthyosaurus was likely adapted for hunting in deep or murky waters. Its diet consisted primarily of fish and squid, which it caught with its long, tooth-filled jaws.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ichthyosauria',
            family: 'Ichthyosauridae',
            genus: 'Ichthyosaurus',
            species: 'I. communis'
        }
    },
    {
        id: 'mosasaurus',
        name: 'Mosasaurus',
        scientificName: 'Mosasaurus hoffmannii',
        commonName: 'Mosasaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '82 - 66 million years ago',
        diet: 'Carnivore',
        length: '13 - 18 meters',
        weight: '5,000 - 15,000 kg',
        location: 'Worldwide (marine)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Mosasaurus_beaugei1DB.jpg/800px-Mosasaurus_beaugei1DB.jpg',
        imageCaption: 'Restoration of Mosasaurus',
        description: `Mosasaurus was among the largest and most fearsome marine predators of the Late Cretaceous period. These massive marine lizards, closely related to modern monitor lizards and snakes, were the apex predators of the world's oceans for the final 20 million years of the dinosaur age.

With lengths potentially exceeding 17 meters, Mosasaurus was a formidable hunter equipped with powerful jaws containing rows of conical teeth. Uniquely, it had a second set of teeth on its palate (called pterygoid teeth) that helped grip and move prey down its throat, similar to snakes.

Mosasaurus was fully aquatic and could not venture onto land. Its limbs had evolved into flippers, and it propelled itself through the water with a powerful, vertically flattened tail. It likely hunted a variety of prey including fish, ammonites, sea birds, other marine reptiles, and possibly even sharks.

The first Mosasaurus fossils were discovered in the Netherlands in 1764, making it one of the first prehistoric reptiles known to science. Its discovery was important in establishing the concept of extinction, as scientists realized it represented a creature no longer alive—a revolutionary idea at the time.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Squamata',
            family: 'Mosasauridae',
            genus: 'Mosasaurus',
            species: 'M. hoffmannii'
        }
    },
    {
        id: 'archaeopteryx',
        name: 'Archaeopteryx',
        scientificName: 'Archaeopteryx lithographica',
        commonName: 'First Bird',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '150 million years ago',
        diet: 'Carnivore (insects, small animals)',
        length: '0.5 meters',
        weight: '0.8 - 1 kg',
        location: 'Germany',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Archaeopteryx_lithographica_%28Berlin_specimen%29.jpg/800px-Archaeopteryx_lithographica_%28Berlin_specimen%29.jpg',
        imageCaption: 'The Berlin specimen of Archaeopteryx',
        description: `Archaeopteryx, meaning "ancient wing," is perhaps the most important fossil in the history of paleontology. Discovered just two years after Darwin published "On the Origin of Species," this crow-sized creature provided compelling evidence for evolution by displaying a remarkable combination of reptilian and avian features.

Archaeopteryx possessed features of both dinosaurs and birds. Like dinosaurs, it had teeth, a bony tail, and clawed fingers. Like birds, it had flight feathers, a wishbone, and feathered wings. This combination made it a perfect "transitional fossil" demonstrating how birds evolved from small theropod dinosaurs.

Whether Archaeopteryx could truly fly or merely glide remains debated. Its flight feathers were asymmetrical (a feature of powered flight in modern birds), and it had a relatively large brain for its size. However, its breastbone lacked the keel needed to anchor powerful flight muscles. Most paleontologists believe it was capable of at least limited powered flight.

Only about a dozen specimens of Archaeopteryx have been found, all from the Solnhofen limestone of Bavaria, Germany. This fine-grained limestone preserved exceptional detail, including the impressions of individual feathers, making these among the most beautiful and scientifically valuable fossils ever discovered.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Aves',
            order: 'Archaeopterygiformes',
            family: 'Archaeopterygidae',
            genus: 'Archaeopteryx',
            species: 'A. lithographica'
        }
    },

    // ==================== CENOZOIC ERA ====================
    {
        id: 'mammoth',
        name: 'Woolly Mammoth',
        scientificName: 'Mammuthus primigenius',
        commonName: 'Woolly Mammoth',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '400,000 - 4,000 years ago',
        diet: 'Herbivore',
        length: '4 - 4.5 meters',
        weight: '4,000 - 6,000 kg',
        location: 'Northern Hemisphere (Asia, Europe, North America)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Woolly_mammoth_%28Mammuthus_primigenius%29_-_Mauricio_Ant%C3%B3n.jpg/800px-Woolly_mammoth_%28Mammuthus_primigenius%29_-_Mauricio_Ant%C3%B3n.jpg',
        imageCaption: 'Life restoration of Woolly Mammoth',
        description: `The Woolly Mammoth was one of the most iconic Ice Age animals, a close relative of modern elephants adapted to life in the cold steppes and tundra of the Northern Hemisphere. These magnificent creatures coexisted with early humans and featured prominently in prehistoric art.

Adapted to frigid climates, Woolly Mammoths possessed several cold-weather features. Their thick, shaggy coat consisted of long outer hair up to 90 cm long over a dense undercoat. Small ears and a short tail minimized heat loss. A thick layer of fat up to 10 cm thick provided insulation and energy reserves.

The mammoth's curved tusks, which could reach 4.2 meters in length, were used for fighting, display, and clearing snow from vegetation. Their molars were adapted for grinding tough, fibrous grasses of the mammoth steppe, with ridged plates that wore down and were replaced throughout life.

Remarkably well-preserved mammoth specimens have been found frozen in Siberian permafrost, some with soft tissue, hair, and even stomach contents intact. DNA has been extracted from these specimens, and there are ongoing scientific efforts to potentially resurrect the species through genetic engineering, though this remains highly controversial.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Proboscidea',
            family: 'Elephantidae',
            genus: 'Mammuthus',
            species: 'M. primigenius'
        }
    },
    {
        id: 'smilodon',
        name: 'Smilodon',
        scientificName: 'Smilodon fatalis',
        commonName: 'Saber-toothed Cat',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '2.5 million - 10,000 years ago',
        diet: 'Carnivore',
        length: '1.5 - 2.2 meters',
        weight: '160 - 280 kg',
        location: 'North and South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Smilodon_fatalis_Sergiodlarosa.jpg/800px-Smilodon_fatalis_Sergiodlarosa.jpg',
        imageCaption: 'Life restoration of Smilodon fatalis',
        description: `Smilodon, commonly known as the saber-toothed cat, was one of the most fearsome predators of the Ice Age. Despite often being called a "saber-toothed tiger," Smilodon was not closely related to modern tigers or any living cat—it belonged to an extinct subfamily.

The most distinctive feature of Smilodon was its enormous canine teeth, which could reach 28 centimeters in length in the largest species (Smilodon populator). These teeth were actually quite fragile and could break if they hit bone, suggesting Smilodon used them precisely, targeting soft tissue like the throat.

Unlike modern big cats built for speed, Smilodon was powerfully built with a muscular body, relatively short legs, and a bobbed tail. It was likely an ambush predator that used strength rather than speed to subdue prey. Its powerful forelimbs could wrestle large prey to the ground before delivering a killing bite.

The La Brea Tar Pits in Los Angeles have yielded thousands of Smilodon specimens, more than any other site. Analysis suggests Smilodon may have been social, as many specimens show healed injuries that would have required a long recovery—possible only with group support. Smilodon went extinct about 10,000 years ago, likely due to a combination of climate change and the disappearance of its large prey.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Carnivora',
            family: 'Felidae',
            genus: 'Smilodon',
            species: 'S. fatalis'
        }
    },
    {
        id: 'megalodon',
        name: 'Megalodon',
        scientificName: 'Otodus megalodon',
        commonName: 'Megalodon',
        period: 'neogene',
        era: 'Cenozoic',
        years: '23 - 3.6 million years ago',
        diet: 'Carnivore',
        length: '15 - 18 meters',
        weight: '30,000 - 65,000 kg',
        location: 'Worldwide (marine)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Megalodon_shark_jaws_museum_of_natural_history_068.jpg/800px-Megalodon_shark_jaws_museum_of_natural_history_068.jpg',
        imageCaption: 'Reconstructed Megalodon jaws',
        description: `Megalodon was the largest shark ever to exist and one of the most powerful predators in Earth's history. This massive shark lived during the Miocene and Pliocene epochs, reaching lengths of possibly 18 meters—three times longer than the largest great white sharks.

As a cartilaginous fish, Megalodon's skeleton was made of cartilage rather than bone, so it rarely fossilized. What we know about its size comes primarily from its teeth, which are abundant in the fossil record. These enormous teeth could reach over 18 centimeters in length and are found on every continent.

Based on tooth size and comparison with modern sharks, scientists estimate Megalodon could bite with a force of up to 182,000 newtons—the most powerful bite of any animal ever. Its preferred prey appears to have been whales, based on bite marks found on fossilized whale bones.

Megalodon went extinct approximately 3.6 million years ago. The exact cause remains debated but likely involved a combination of factors: cooling oceans, the decline of its prey species, and competition from newly evolved great white sharks. Despite occasional claims, there is no scientific evidence that Megalodon survives today.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Chondrichthyes',
            order: 'Lamniformes',
            family: 'Otodontidae',
            genus: 'Otodus',
            species: 'O. megalodon'
        }
    },
    {
        id: 'glyptodon',
        name: 'Glyptodon',
        scientificName: 'Glyptodon clavipes',
        commonName: 'Glyptodon',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '5.3 million - 11,000 years ago',
        diet: 'Herbivore',
        length: '3 - 3.5 meters',
        weight: '2,000 kg',
        location: 'South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Glyptodon_%28Riha2000%29.jpg/800px-Glyptodon_%28Riha2000%29.jpg',
        imageCaption: 'Skeleton of Glyptodon',
        description: `Glyptodon was a giant armored mammal related to modern armadillos. About the size of a Volkswagen Beetle, this impressive creature was covered in a massive domed shell made up of over 1,000 fused bony plates called osteoderms, similar to a turtle's shell but evolved independently.

Unlike turtles, Glyptodon could not retract into its shell. Instead, it had a bony cap on top of its head and armor-plated skin on its legs for protection. Some species had a heavily armored tail that ended in a spiked club, likely used for defense against predators and possibly in combat with other Glyptodons.

Glyptodon was an herbivore with a weak bite force, feeding on grasses and other low-growing vegetation. Its large size meant it had few natural predators, though it may have been hunted by the giant terror bird Titanis and later by humans.

Early humans in South America encountered Glyptodon and may have used its shells as shelters—a dwelling for prehistoric people. The arrival of humans is believed to have contributed to Glyptodon's extinction around 11,000 years ago, along with climate changes at the end of the Ice Age.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Cingulata',
            family: 'Chlamyphoridae',
            genus: 'Glyptodon',
            species: 'G. clavipes'
        }
    },
    {
        id: 'megatherium',
        name: 'Megatherium',
        scientificName: 'Megatherium americanum',
        commonName: 'Giant Ground Sloth',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '5.3 million - 11,000 years ago',
        diet: 'Herbivore',
        length: '6 meters',
        weight: '4,000 - 6,000 kg',
        location: 'South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Megatherum_DB.jpg/800px-Megatherum_DB.jpg',
        imageCaption: 'Life restoration of Megatherium americanum',
        description: `Megatherium was one of the largest land mammals ever to exist, a giant ground sloth that could reach weights of up to 6 tonnes. Standing on its hind legs, it could reach heights of over 6 meters, towering above early humans who encountered these magnificent beasts.

Despite being related to modern tree sloths, Megatherium was far too large to climb. It lived on the ground and could rear up on its powerful hind legs to reach vegetation high in trees. Its massive, curved claws—up to 30 centimeters long—were used to pull down branches and strip leaves.

Megatherium had a robust skeleton and thick, leathery skin embedded with small bones called osteoderms, providing some protection against predators. Its only significant threat was likely the saber-toothed cat Smilodon and, later, human hunters.

Some scientists have proposed that Megatherium may have been partially omnivorous or even a scavenger, using its size and claws to drive other predators from their kills. However, isotope analysis of its bones suggests it was primarily a browser, feeding on leaves, shrubs, and possibly some fruits.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Pilosa',
            family: 'Megatheriidae',
            genus: 'Megatherium',
            species: 'M. americanum'
        }
    },
    {
        id: 'phorusrhacos',
        name: 'Terror Bird',
        scientificName: 'Phorusrhacos longissimus',
        commonName: 'Terror Bird',
        period: 'paleogene',
        era: 'Cenozoic',
        years: '27 - 15 million years ago',
        diet: 'Carnivore',
        length: '2.5 meters (height)',
        weight: '130 kg',
        location: 'South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Phorusrhacos_longissimus.jpg/800px-Phorusrhacos_longissimus.jpg',
        imageCaption: 'Skeleton of Phorusrhacos longissimus',
        description: `Phorusrhacos, commonly known as a "terror bird," was a giant flightless predatory bird that dominated South America for millions of years. Standing 2.5 meters tall, these fearsome hunters were the apex predators of their ecosystem before large mammalian carnivores arrived.

Terror birds had massive skulls up to 60 centimeters long, equipped with powerful hooked beaks capable of delivering devastating strikes. Their hunting method likely involved using their strong legs to chase down prey and then dispatching it with powerful downward strikes of their axe-like beak.

Unable to fly, Phorusrhacos had vestigial wings that may have been used for balance while running or striking prey. Its long, powerful legs enabled it to run at high speeds, making it an effective pursuit predator. Some estimates suggest terror birds could run at speeds exceeding 48 km/h.

Terror birds evolved to fill the large predator niche in South America when the continent was isolated from other landmasses. They thrived for over 60 million years until the formation of the Isthmus of Panama allowed North American mammals, including saber-toothed cats and other predators, to migrate south. Competition with these newcomers likely contributed to their eventual extinction.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Aves',
            order: 'Cariamiformes',
            family: 'Phorusrhacidae',
            genus: 'Phorusrhacos',
            species: 'P. longissimus'
        }
    },

    // ==================== ADDITIONAL ORDOVICIAN ====================
    {
        id: 'orthoceras',
        name: 'Orthoceras',
        scientificName: 'Orthoceras regulare',
        commonName: 'Straight-shelled Nautiloid',
        period: 'ordovician',
        era: 'Paleozoic',
        years: '470 - 410 million years ago',
        diet: 'Carnivore',
        length: '15 cm - 4 meters',
        weight: 'Unknown',
        location: 'Worldwide (marine)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Orthoceras_BW.jpg',
        imageCaption: 'Reconstruction of Orthoceras',
        description: `Orthoceras was a genus of nautiloid cephalopods that lived during the Ordovician period. Unlike the coiled shells of modern nautiluses, Orthoceras had a long, straight conical shell that could reach lengths of over 4 meters in some species.

These ancient mollusks were among the top predators of their time. They propelled themselves through the water using jet propulsion, squirting water through a siphon. Their shells were divided into chambers filled with gas, allowing them to control their buoyancy.

Orthoceras fossils are extremely common and have been found on every continent. Their polished fossils are popular in the fossil trade, often appearing in decorative items. The characteristic straight shells make them easily recognizable.

Like modern cephalopods, Orthoceras likely had tentacles for capturing prey, well-developed eyes, and a beak for feeding. They were important predators in Ordovician marine ecosystems.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Mollusca',
            class: 'Cephalopoda',
            order: 'Orthocerida',
            family: 'Orthoceratidae',
            genus: 'Orthoceras',
            species: 'O. regulare'
        }
    },
    {
        id: 'cameroceras',
        name: 'Cameroceras',
        scientificName: 'Cameroceras trentonense',
        commonName: 'Giant Orthocone',
        period: 'ordovician',
        era: 'Paleozoic',
        years: '470 - 440 million years ago',
        diet: 'Carnivore',
        length: '6 - 11 meters',
        weight: 'Unknown (estimated hundreds of kg)',
        location: 'North America, Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Cameroceras_inaequabile.jpg',
        imageCaption: 'Fossil of Cameroceras',
        description: `Cameroceras was one of the largest animals of the Ordovician period and possibly the largest cephalopod ever to exist. This giant nautiloid had a straight, conical shell that may have reached lengths of 6 to 11 meters.

As an apex predator of its time, Cameroceras would have hunted trilobites, sea scorpions, and other marine creatures. Its massive size meant it had few natural enemies. Like other nautiloids, it likely used jet propulsion to move through the water.

The shell was divided into gas-filled chambers that provided buoyancy. The animal lived in the final, largest chamber and could withdraw into the shell for protection. Tentacles surrounding the mouth would have captured and manipulated prey.

Cameroceras lived in the shallow seas that covered much of North America and Europe during the Ordovician. Its extinction, along with many other large nautiloids, occurred during the mass extinction event at the end of the Ordovician period.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Mollusca',
            class: 'Cephalopoda',
            order: 'Endocerida',
            family: 'Endoceratidae',
            genus: 'Cameroceras',
            species: 'C. trentonense'
        }
    },

    // ==================== ADDITIONAL SILURIAN ====================
    {
        id: 'eurypterus',
        name: 'Eurypterus',
        scientificName: 'Eurypterus remipes',
        commonName: 'Sea Scorpion',
        period: 'silurian',
        era: 'Paleozoic',
        years: '432 - 418 million years ago',
        diet: 'Carnivore',
        length: '13 - 23 cm',
        weight: 'Unknown',
        location: 'North America, Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Eurypterus_Paleoart.jpg',
        imageCaption: 'Reconstruction of Eurypterus',
        description: `Eurypterus was a genus of eurypterids, commonly known as sea scorpions, that lived during the Silurian period. Despite their nickname, eurypterids were not true scorpions but were related to modern horseshoe crabs and arachnids.

Eurypterus is one of the most well-known eurypterids, with hundreds of specimens discovered. It had a broad, flattened body with compound eyes, a pair of large paddle-like swimming legs, and four pairs of walking legs. A long, pointed telson (tail spine) extended from the rear.

These animals inhabited brackish and freshwater environments, though some lived in marine settings. They were predators and scavengers, feeding on smaller invertebrates. Eurypterus could swim using its paddle-like rear legs or walk along the bottom.

Eurypterus remipes is the state fossil of New York, where many specimens have been found in Silurian rocks. The abundance of well-preserved fossils has made it one of the best-studied eurypterids.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Arthropoda',
            class: 'Merostomata',
            order: 'Eurypterida',
            family: 'Eurypteridae',
            genus: 'Eurypterus',
            species: 'E. remipes'
        }
    },
    {
        id: 'pterygotus',
        name: 'Pterygotus',
        scientificName: 'Pterygotus anglicus',
        commonName: 'Giant Sea Scorpion',
        period: 'silurian',
        era: 'Paleozoic',
        years: '428 - 391 million years ago',
        diet: 'Carnivore',
        length: 'Up to 2.3 meters',
        weight: 'Unknown (estimated 50-100 kg)',
        location: 'Worldwide',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Pterygotus_anglicus.jpg',
        imageCaption: 'Reconstruction of Pterygotus',
        description: `Pterygotus was one of the largest arthropods ever to exist, a giant sea scorpion that could reach lengths of over 2 meters. This fearsome predator was the apex predator of Silurian and early Devonian seas.

Unlike its smaller relative Eurypterus, Pterygotus had large, powerful chelicerae (pincers) that could grab and tear prey. Its compound eyes were well-developed, providing good vision for hunting. The body was streamlined for swimming, with paddle-like appendages for propulsion.

Pterygotus was an active predator that likely hunted fish, trilobites, and other marine creatures. Its large size and powerful claws made it a formidable hunter. Some specimens show evidence of injuries that had healed, suggesting combat with other large animals.

The discovery of giant eurypterids like Pterygotus changed scientific understanding of ancient arthropods. Before their discovery, scientists had not imagined that arthropods could reach such enormous sizes.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Arthropoda',
            class: 'Merostomata',
            order: 'Eurypterida',
            family: 'Pterygotidae',
            genus: 'Pterygotus',
            species: 'P. anglicus'
        }
    },

    // ==================== ADDITIONAL TRIASSIC ====================
    {
        id: 'coelophysis',
        name: 'Coelophysis',
        scientificName: 'Coelophysis bauri',
        commonName: 'Coelophysis',
        period: 'triassic',
        era: 'Mesozoic',
        years: '216 - 203 million years ago',
        diet: 'Carnivore',
        length: '3 meters',
        weight: '15 - 30 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Coelophysis_size.jpg',
        imageCaption: 'Size comparison of Coelophysis',
        description: `Coelophysis was one of the earliest dinosaurs and one of the best-known Triassic theropods. This small, agile predator lived in what is now the southwestern United States approximately 216 million years ago.

Coelophysis had a lightweight build with hollow bones (its name means "hollow form"), a long neck, and a narrow head filled with sharp, serrated teeth. Its body was built for speed, with long legs and a counterbalancing tail.

The Ghost Ranch quarry in New Mexico has yielded hundreds of Coelophysis specimens, making it one of the most well-documented early dinosaurs. The mass death assemblage suggests these animals may have lived in groups and died together during a drought or flood.

Coelophysis was a predator that likely hunted small reptiles, amphibians, and insects. Some specimens were initially thought to contain juvenile Coelophysis bones in their stomach region, suggesting cannibalism, but this has since been disputed.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Coelophysidae',
            genus: 'Coelophysis',
            species: 'C. bauri'
        }
    },
    {
        id: 'postosuchus',
        name: 'Postosuchus',
        scientificName: 'Postosuchus kirkpatricki',
        commonName: 'Postosuchus',
        period: 'triassic',
        era: 'Mesozoic',
        years: '228 - 202 million years ago',
        diet: 'Carnivore',
        length: '4 - 5 meters',
        weight: '250 - 300 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Postosuchus_kirkpatricki.jpg',
        imageCaption: 'Skeleton of Postosuchus',
        description: `Postosuchus was one of the apex predators of the Late Triassic, a large rauisuchian archosaur that dominated North American ecosystems before the rise of large theropod dinosaurs. Despite its dinosaur-like appearance, it was more closely related to crocodilians.

This powerful predator had a massive skull filled with serrated teeth, a deep body, and could potentially walk on two legs for short distances, though it was primarily quadrupedal. Bony armor plates (osteoderms) covered its back and sides.

Postosuchus was the apex predator of its environment, preying on early dinosaurs, dicynodonts, and other reptiles. Its powerful jaws and large teeth suggest it could tackle substantial prey. Some specimens show evidence of bite marks from other Postosuchus, suggesting intraspecific combat.

The extinction of rauisuchians like Postosuchus at the end of the Triassic opened ecological niches that would later be filled by large theropod dinosaurs like Allosaurus and eventually Tyrannosaurus rex.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Rauisuchia',
            family: 'Rauisuchidae',
            genus: 'Postosuchus',
            species: 'P. kirkpatricki'
        }
    },

    // ==================== ADDITIONAL CARBONIFEROUS ====================
    {
        id: 'meganeura',
        name: 'Meganeura',
        scientificName: 'Meganeura monyi',
        commonName: 'Giant Dragonfly',
        period: 'carboniferous',
        era: 'Paleozoic',
        years: '305 - 299 million years ago',
        diet: 'Carnivore',
        length: '65 cm wingspan',
        weight: 'Unknown (estimated 150 g)',
        location: 'Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Meganeura_monyi.png',
        imageCaption: 'Reconstruction of Meganeura',
        description: `Meganeura was a giant dragonfly-like insect that lived during the Carboniferous period. With a wingspan of over 65 centimeters, it was one of the largest insects ever to exist.

The enormous size of Meganeura and other Carboniferous insects is attributed to the high oxygen levels in the atmosphere during this period, which reached approximately 35% compared to today's 21%. This allowed insects, which breathe through a system of tubes, to grow much larger than modern species can.

Meganeura was an aerial predator that likely hunted other insects and small vertebrates. Its large compound eyes would have provided excellent vision for tracking prey. Like modern dragonflies, it was probably a skilled flier capable of hovering and rapid direction changes.

Despite its dragonfly-like appearance, Meganeura belonged to the extinct order Protodonata, which were the ancestors of modern dragonflies and damselflies. These giants disappeared as oxygen levels declined at the end of the Paleozoic era.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Arthropoda',
            class: 'Insecta',
            order: 'Protodonata',
            family: 'Meganeuridae',
            genus: 'Meganeura',
            species: 'M. monyi'
        }
    },

    // ==================== ADDITIONAL PERMIAN ====================
    {
        id: 'gorgonops',
        name: 'Gorgonops',
        scientificName: 'Gorgonops torvus',
        commonName: 'Gorgonops',
        period: 'permian',
        era: 'Paleozoic',
        years: '260 - 254 million years ago',
        diet: 'Carnivore',
        length: '2 - 3 meters',
        weight: '100 - 300 kg',
        location: 'South Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Gorgonops_BW.jpg',
        imageCaption: 'Reconstruction of Gorgonops',
        description: `Gorgonops was a fearsome predator of the Late Permian period, a gorgonopsid therapsid that was among the first saber-toothed predators. Despite looking somewhat mammal-like, it predated true mammals by tens of millions of years.

The most striking feature of Gorgonops was its large canine teeth, which could reach 12 centimeters in length. These saber-like fangs were used to deliver killing bites to large prey. The skull was large and powerfully built to support massive jaw muscles.

Gorgonops was part of a diverse group of therapsids called gorgonopsids, which were the dominant predators of the Late Permian. They represented an evolutionary experiment in saber-toothed predation that would later be repeated by saber-toothed cats.

The gorgonopsids, including Gorgonops, went extinct during the Permian-Triassic extinction event, the largest mass extinction in Earth's history. Their ecological role as apex predators would eventually be filled by archosaurs and later by dinosaurs.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Synapsida',
            order: 'Therapsida',
            family: 'Gorgonopsidae',
            genus: 'Gorgonops',
            species: 'G. torvus'
        }
    },

    // ==================== ADDITIONAL PALEOGENE ====================
    {
        id: 'basilosaurus',
        name: 'Basilosaurus',
        scientificName: 'Basilosaurus cetoides',
        commonName: 'King Lizard Whale',
        period: 'paleogene',
        era: 'Cenozoic',
        years: '41 - 33 million years ago',
        diet: 'Carnivore',
        length: '15 - 18 meters',
        weight: '5,000 - 6,000 kg',
        location: 'North America, Africa, Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Basilosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Basilosaurus',
        description: `Basilosaurus was one of the earliest large whales, an early cetacean that lived during the Eocene epoch. Despite its name meaning "king lizard" (it was initially mistaken for a marine reptile), Basilosaurus was a fully aquatic mammal.

This ancient whale had an extremely elongated body, much longer relative to its width than modern whales. It possessed small hind limbs that were vestigial and non-functional for swimming, providing evidence of whales' evolution from land mammals.

Basilosaurus was an apex predator of Eocene seas, feeding on fish and smaller marine mammals. Its teeth were differentiated like those of most mammals, unlike the uniform teeth of modern toothed whales. It likely hunted in warm, shallow seas.

The state fossil of Alabama, Basilosaurus has been found extensively in the southeastern United States. Complete skeletons have helped scientists understand the transition from early whales to the fully aquatic forms we see today.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Cetacea',
            family: 'Basilosauridae',
            genus: 'Basilosaurus',
            species: 'B. cetoides'
        }
    },
    {
        id: 'gastornis',
        name: 'Gastornis',
        scientificName: 'Gastornis gigantea',
        commonName: 'Gastornis',
        period: 'paleogene',
        era: 'Cenozoic',
        years: '56 - 45 million years ago',
        diet: 'Herbivore',
        length: '2 meters (height)',
        weight: '100 - 175 kg',
        location: 'North America, Europe, Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Gastornis_giganteus.jpg',
        imageCaption: 'Skeleton of Gastornis',
        description: `Gastornis (formerly known as Diatryma in North America) was a giant flightless bird that lived during the Paleocene and Eocene epochs. Standing about 2 meters tall with a massive beak, it was one of the largest birds of its time.

For many years, Gastornis was depicted as a fearsome predator that hunted early horses and other mammals. However, recent research suggests it was actually an herbivore. Analysis of its beak shows it was better suited for crushing tough vegetation and seeds rather than tearing flesh.

The massive skull and beak of Gastornis would have been powerful enough to crack open hard seeds and nuts. Its stocky build and small wings indicate it was entirely flightless. Footprints show it had clawed feet, though these may have been used for digging rather than predation.

Gastornis lived in a world before large mammalian carnivores had evolved. It filled a unique ecological niche as a large terrestrial herbivore during the recovery period after the dinosaur extinction.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Aves',
            order: 'Gastornithiformes',
            family: 'Gastornithidae',
            genus: 'Gastornis',
            species: 'G. gigantea'
        }
    },

    // ==================== ADDITIONAL NEOGENE ====================
    {
        id: 'paraceratherium',
        name: 'Paraceratherium',
        scientificName: 'Paraceratherium transouralicum',
        commonName: 'Giant Rhinoceros',
        period: 'neogene',
        era: 'Cenozoic',
        years: '34 - 23 million years ago',
        diet: 'Herbivore',
        length: '7 - 8 meters',
        weight: '15,000 - 20,000 kg',
        location: 'Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Indricotherium_BW.jpg',
        imageCaption: 'Reconstruction of Paraceratherium',
        description: `Paraceratherium (also known as Indricotherium) was the largest land mammal ever to exist. This hornless rhinoceros relative stood about 5 meters tall at the shoulder and could reach leaves 8 meters above the ground.

Despite being related to modern rhinoceroses, Paraceratherium looked quite different. It had a relatively small head on an extremely long neck, and lacked the horn that characterizes most rhinos. Its body plan was more similar to a giant horse or giraffe.

Paraceratherium was an herbivore that browsed on leaves from tall trees, filling a similar ecological niche to modern giraffes but at an even larger scale. Its enormous size meant adult individuals had virtually no predators.

This giant lived during the Oligocene and early Miocene epochs in central Asia, where fossils have been found in Kazakhstan, Pakistan, and China. The climate during this time supported forests and woodlands that could sustain such a large browser.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Perissodactyla',
            family: 'Paraceratheriidae',
            genus: 'Paraceratherium',
            species: 'P. transouralicum'
        }
    },

    // ==================== MORE CAMBRIAN ====================
    {
        id: 'opabinia',
        name: 'Opabinia',
        scientificName: 'Opabinia regalis',
        commonName: 'Opabinia',
        period: 'cambrian',
        era: 'Paleozoic',
        years: '505 million years ago',
        diet: 'Carnivore',
        length: '4 - 7 cm',
        weight: 'Unknown',
        location: 'Canada (Burgess Shale)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Opabinia_BW2.jpg',
        imageCaption: 'Reconstruction of Opabinia',
        description: `Opabinia was one of the strangest creatures of the Cambrian period, so bizarre that when it was first presented to scientists in 1972, the audience reportedly burst into laughter. This small but remarkable animal had five eyes and a trunk-like proboscis ending in a claw.

The five eyes of Opabinia were arranged in a peculiar pattern: two pairs on stalks and one central eye. This unusual arrangement would have given it excellent all-around vision for detecting predators and prey. The flexible proboscis could reach under its body to pass food to its backward-facing mouth.

Opabinia had a soft, segmented body with lateral lobes used for swimming, similar to Anomalocaris. It likely lived on or near the seafloor, using its proboscis to probe for small prey or detritus in the sediment.

Known only from the Burgess Shale of British Columbia, Opabinia is considered one of the most important fossils for understanding the diversity of early animal life. Its unique body plan has no direct modern equivalent.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Arthropoda',
            class: 'Dinocaridida',
            order: 'Opabiniida',
            family: 'Opabiniidae',
            genus: 'Opabinia',
            species: 'O. regalis'
        }
    },
    {
        id: 'hallucigenia',
        name: 'Hallucigenia',
        scientificName: 'Hallucigenia sparsa',
        commonName: 'Hallucigenia',
        period: 'cambrian',
        era: 'Paleozoic',
        years: '508 million years ago',
        diet: 'Unknown (possibly detritivore)',
        length: '0.5 - 3 cm',
        weight: 'Unknown',
        location: 'Canada, China',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Hallucigenia_sparsa.jpg',
        imageCaption: 'Fossil of Hallucigenia',
        description: `Hallucigenia is one of the most enigmatic creatures from the Cambrian period, so strange that it was named for its "dream-like" appearance. For decades, scientists could not determine which end was the head or even which side was up.

This tiny animal had a worm-like body with two rows of spines on its back and seven pairs of legs ending in claws underneath. Early reconstructions depicted it upside-down, with the spines as legs and the legs as tentacles on its back.

Recent research has finally revealed Hallucigenia's true orientation and identified its head, which had a small pair of eyes and a circular mouth with needle-like teeth. Similar teeth lined its throat, helping to grip and process food.

Hallucigenia is now recognized as a relative of modern velvet worms (onychophorans), helping to fill in the evolutionary history of this unusual group. It represents the kind of bizarre experimentation that characterized early animal evolution.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Lobopodia',
            class: 'Xenusia',
            order: 'Hallucigeniida',
            family: 'Hallucigeniidae',
            genus: 'Hallucigenia',
            species: 'H. sparsa'
        }
    },

    // ==================== MORE DEVONIAN ====================
    {
        id: 'acanthostega',
        name: 'Acanthostega',
        scientificName: 'Acanthostega gunnari',
        commonName: 'Acanthostega',
        period: 'devonian',
        era: 'Paleozoic',
        years: '365 million years ago',
        diet: 'Carnivore',
        length: '60 cm',
        weight: 'Unknown',
        location: 'Greenland',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Acanthostega_BW.jpg',
        imageCaption: 'Reconstruction of Acanthostega',
        description: `Acanthostega was one of the earliest known tetrapods, providing crucial evidence for how vertebrates transitioned from water to land. Unlike the slightly later Tiktaalik, Acanthostega had fully formed legs with toes, yet it was almost entirely aquatic.

Remarkably, Acanthostega had eight toes on each limb, challenging the earlier assumption that the five-fingered condition was primitive. Its legs were not suited for walking on land but were likely used for navigating through aquatic vegetation and holding onto plants.

Acanthostega retained many fish-like features including functional gills, a tail fin, and a lateral line system for detecting water movements. This suggests that legs evolved for purposes other than terrestrial locomotion, possibly for moving through shallow, vegetation-choked waters.

The discovery of Acanthostega in 1987 revolutionized understanding of the fish-to-tetrapod transition, showing that the evolution of limbs preceded the move to land rather than being a response to it.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Sarcopterygii',
            order: 'Ichthyostegalia',
            family: 'Acanthostegidae',
            genus: 'Acanthostega',
            species: 'A. gunnari'
        }
    },

    // ==================== MORE JURASSIC ====================
    {
        id: 'ceratosaurus',
        name: 'Ceratosaurus',
        scientificName: 'Ceratosaurus nasicornis',
        commonName: 'Ceratosaurus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '153 - 148 million years ago',
        diet: 'Carnivore',
        length: '5.5 - 7 meters',
        weight: '500 - 1,000 kg',
        location: 'North America, Europe, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Ceratosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Ceratosaurus',
        description: `Ceratosaurus was a medium-sized theropod dinosaur distinguished by the prominent horn on its nose and smaller horns above its eyes. Its name means "horned lizard," referring to these distinctive features.

Living alongside larger predators like Allosaurus, Ceratosaurus was a formidable hunter in its own right. It had a deep tail and powerful jaws filled with blade-like teeth. A row of small osteoderms (bony plates) ran along its back, unusual for a theropod.

The nasal horn was likely used for display rather than combat, possibly for species recognition or attracting mates. Ceratosaurus had proportionally longer teeth relative to its skull size than Allosaurus, suggesting different feeding strategies between the two predators.

Ceratosaurus was more primitive than Allosaurus and other large Jurassic theropods, retaining features like four-fingered hands that more advanced theropods had lost. It may have preferred different prey or habitats, allowing it to coexist with other predators.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Ceratosauridae',
            genus: 'Ceratosaurus',
            species: 'C. nasicornis'
        }
    },
    {
        id: 'compsognathus',
        name: 'Compsognathus',
        scientificName: 'Compsognathus longipes',
        commonName: 'Compsognathus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '150 million years ago',
        diet: 'Carnivore',
        length: '0.65 - 1 meter',
        weight: '0.83 - 3.5 kg',
        location: 'Germany, France',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Compsognathus_BW.jpg',
        imageCaption: 'Reconstruction of Compsognathus',
        description: `Compsognathus was one of the smallest known dinosaurs, roughly the size of a chicken. For over a century, it held the record for the smallest dinosaur until even tinier species were discovered.

This agile predator had a lightweight build perfect for chasing small prey. One specimen was found with a lizard preserved in its stomach, providing direct evidence of its diet. Its long legs suggest it was a fast runner.

Compsognathus lived on islands in what is now Europe during the Late Jurassic. Its small size may be an example of island dwarfism, where animals evolve smaller body sizes in response to limited resources.

The exquisite preservation of Compsognathus in fine-grained limestone has revealed detailed anatomy. It lived at the same time and place as Archaeopteryx, providing important comparisons between early birds and small theropod dinosaurs.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Compsognathidae',
            genus: 'Compsognathus',
            species: 'C. longipes'
        }
    },
    {
        id: 'kentrosaurus',
        name: 'Kentrosaurus',
        scientificName: 'Kentrosaurus aethiopicus',
        commonName: 'Kentrosaurus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '155 - 150 million years ago',
        diet: 'Herbivore',
        length: '4.5 meters',
        weight: '1,100 kg',
        location: 'Tanzania',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Kentrosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Kentrosaurus',
        description: `Kentrosaurus was an African relative of Stegosaurus, known for its impressive array of plates and spikes. While smaller than its famous cousin, Kentrosaurus had proportionally more spikes, including a pair projecting from its shoulders.

The body of Kentrosaurus was protected by a combination of flat plates on the neck and forward back, transitioning to paired spikes along the rear half of its body and tail. This "pincushion" arrangement provided excellent defense against predators.

Like other stegosaurs, Kentrosaurus had a remarkably small head relative to its body size. It browsed on low-growing vegetation, as its body structure would have prevented it from raising its head very high.

Kentrosaurus was discovered in Tanzania during German colonial expeditions in the early 1900s. Many specimens were shipped to Berlin, where some were destroyed during World War II. The surviving fossils remain important for understanding stegosaur diversity.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Stegosauridae',
            genus: 'Kentrosaurus',
            species: 'K. aethiopicus'
        }
    },

    // ==================== MORE CRETACEOUS ====================
    {
        id: 'parasaurolophus',
        name: 'Parasaurolophus',
        scientificName: 'Parasaurolophus walkeri',
        commonName: 'Parasaurolophus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '76 - 73 million years ago',
        diet: 'Herbivore',
        length: '9.5 meters',
        weight: '2,500 - 5,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Parasaurolophus_cyrtocristatus.jpg',
        imageCaption: 'Skeleton of Parasaurolophus',
        description: `Parasaurolophus is one of the most recognizable dinosaurs, famous for its long, backward-curving cranial crest. This tube-like crest could reach nearly 2 meters in length and contained complex nasal passages.

The hollow crest of Parasaurolophus likely served as a resonating chamber for producing sounds. Computer simulations suggest it could produce low-frequency sounds that would carry over long distances, useful for communication in dense forests.

As a hadrosaur (duck-billed dinosaur), Parasaurolophus was a herbivore that could walk on either two or four legs. Its beak was perfect for cropping vegetation, while hundreds of teeth in the back of its mouth ground plant material.

Different species of Parasaurolophus had differently shaped crests, and males likely had larger crests than females. The crests may have played a role in species recognition and mate selection, similar to the elaborate displays of modern birds.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Hadrosauridae',
            genus: 'Parasaurolophus',
            species: 'P. walkeri'
        }
    },
    {
        id: 'pachycephalosaurus',
        name: 'Pachycephalosaurus',
        scientificName: 'Pachycephalosaurus wyomingensis',
        commonName: 'Pachycephalosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '70 - 66 million years ago',
        diet: 'Herbivore/Omnivore',
        length: '4.5 meters',
        weight: '450 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Pachycephalosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Pachycephalosaurus',
        description: `Pachycephalosaurus, meaning "thick-headed lizard," is famous for its remarkable skull dome, which could be up to 25 centimeters thick. This bony dome was surrounded by small horns and bumps.

For decades, scientists believed Pachycephalosaurus used its thick skull for head-butting contests like modern bighorn sheep. However, recent research suggests the dome may have been better suited for flank-butting or simply for display and species recognition.

Pachycephalosaurus was bipedal with a stiff tail for balance. Its teeth suggest an omnivorous diet, possibly including leaves, seeds, and small animals. It was one of the last dinosaurs to exist before the mass extinction.

Only skulls and skull fragments have been definitively identified as Pachycephalosaurus, making its full body shape somewhat speculative. Related species with complete skeletons help fill in the gaps in our knowledge.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Pachycephalosauridae',
            genus: 'Pachycephalosaurus',
            species: 'P. wyomingensis'
        }
    },
    {
        id: 'carnotaurus',
        name: 'Carnotaurus',
        scientificName: 'Carnotaurus sastrei',
        commonName: 'Carnotaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '72 - 69 million years ago',
        diet: 'Carnivore',
        length: '8 - 9 meters',
        weight: '1,350 - 2,100 kg',
        location: 'Argentina',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Carnotaurus_DB.jpg',
        imageCaption: 'Reconstruction of Carnotaurus',
        description: `Carnotaurus, meaning "meat-eating bull," was a large theropod dinosaur known for the distinctive horns above its eyes and its remarkably small arms—even smaller relative to its body than those of Tyrannosaurus rex.

The bull-like horns that give Carnotaurus its name were thick and pointed, likely used for combat between individuals or for display. Its skull was unusually short and deep, with forward-facing eyes that may have provided binocular vision for judging distances.

Carnotaurus was built for speed, with long, powerful legs and a lightweight build. Its tail was muscular and may have contained large muscles for rapid acceleration. It was likely one of the fastest large theropods.

The arms of Carnotaurus were so reduced that they appear almost vestigial, with four fingers that could barely move. Whatever function arms served in theropod evolution, Carnotaurus demonstrates that large predators could thrive without using them.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Abelisauridae',
            genus: 'Carnotaurus',
            species: 'C. sastrei'
        }
    },
    {
        id: 'iguanodon',
        name: 'Iguanodon',
        scientificName: 'Iguanodon bernissartensis',
        commonName: 'Iguanodon',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '126 - 122 million years ago',
        diet: 'Herbivore',
        length: '10 meters',
        weight: '3,000 - 4,000 kg',
        location: 'Europe, North America, Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Iguanodon_BW.jpg',
        imageCaption: 'Reconstruction of Iguanodon',
        description: `Iguanodon was one of the first dinosaurs ever discovered and scientifically described, found in 1822 in England. Its name means "iguana tooth" because its teeth resembled those of modern iguanas.

The most distinctive feature of Iguanodon was its thumb spike, a large, conical structure that may have been used for defense against predators or for intra-species combat. Early reconstructions incorrectly placed this spike on the nose like a horn.

Iguanodon was a large herbivore that could walk on either two or four legs. When moving quickly, it would have been bipedal, but when feeding or moving slowly, it likely walked on all fours. Its hands had three central fingers that could bear weight.

The discovery of multiple Iguanodon skeletons in a Belgian coal mine in 1878 was one of the most important dinosaur finds of the 19th century. The 38 specimens provided unprecedented insight into dinosaur anatomy and behavior.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Iguanodontidae',
            genus: 'Iguanodon',
            species: 'I. bernissartensis'
        }
    },
    {
        id: 'deinonychus',
        name: 'Deinonychus',
        scientificName: 'Deinonychus antirrhopus',
        commonName: 'Deinonychus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '115 - 108 million years ago',
        diet: 'Carnivore',
        length: '3.4 meters',
        weight: '73 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Deinonychus_BW-2.jpg',
        imageCaption: 'Reconstruction of Deinonychus',
        description: `Deinonychus, meaning "terrible claw," was a medium-sized dromaeosaurid dinosaur with a large, sickle-shaped claw on each foot. Its discovery in 1964 revolutionized scientific understanding of dinosaurs as active, agile animals.

The distinctive killing claw of Deinonychus could reach 13 centimeters along its outer edge. Recent studies suggest this claw was used to pin down prey rather than slash, allowing Deinonychus to use its teeth to deliver killing bites.

Deinonychus was the inspiration for the "Velociraptors" in the Jurassic Park films, which are actually much closer in size and anatomy to Deinonychus than to the actual, turkey-sized Velociraptor.

The discovery of multiple Deinonychus specimens near the remains of a single herbivore led to theories that these dinosaurs hunted in packs. This interpretation has been debated, but the association suggests some level of group behavior.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Dromaeosauridae',
            genus: 'Deinonychus',
            species: 'D. antirrhopus'
        }
    },

    // ==================== MORE CRETACEOUS (continued) ====================
    {
        id: 'therizinosaurus',
        name: 'Therizinosaurus',
        scientificName: 'Therizinosaurus cheloniformis',
        commonName: 'Therizinosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '70 million years ago',
        diet: 'Herbivore',
        length: '9 - 10 meters',
        weight: '3,000 - 5,000 kg',
        location: 'Mongolia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Therizinosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Therizinosaurus',
        description: `Therizinosaurus possessed the longest claws of any animal ever known, with each claw measuring up to 1 meter in length. These bizarre appendages initially confused scientists, who first thought they belonged to a giant turtle-like reptile.

Despite being a theropod dinosaur (the group containing T. rex and Velociraptor), Therizinosaurus was an herbivore. Its pot-bellied body, long neck, and small head were adaptations for processing large amounts of plant material.

The enormous claws were likely used for pulling down branches, defense against predators, or display purposes. They were too long and straight to be effective weapons for killing prey.

Therizinosaurus belongs to a strange group called therizinosaurs, which evolved from carnivorous ancestors but became specialized plant-eaters. Their unusual body plan shows how evolution can radically transform an animal's lifestyle.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Therizinosauridae',
            genus: 'Therizinosaurus',
            species: 'T. cheloniformis'
        }
    },
    {
        id: 'oviraptor',
        name: 'Oviraptor',
        scientificName: 'Oviraptor philoceratops',
        commonName: 'Oviraptor',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '75 - 71 million years ago',
        diet: 'Omnivore',
        length: '1.6 - 2 meters',
        weight: '20 - 40 kg',
        location: 'Mongolia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Oviraptor_BW.jpg',
        imageCaption: 'Reconstruction of Oviraptor',
        description: `Oviraptor's name means "egg thief," but this dinosaur was wrongly accused. The first specimen was found near a nest of eggs thought to belong to Protoceratops, but later discoveries revealed the eggs were actually Oviraptor's own.

This small theropod had a distinctive head crest and a toothless, parrot-like beak. The crest varied between species and likely served for display and species recognition. Its diet probably included eggs, small animals, and plants.

Fossils of Oviraptor-like dinosaurs have been found in brooding positions over their nests, showing they cared for their eggs like modern birds. Some specimens died protecting their nests from sandstorms.

Oviraptor was covered in feathers, with particularly long feathers on its arms forming wing-like structures. Though it could not fly, these feathers may have been used for display or for sheltering eggs during incubation.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Oviraptoridae',
            genus: 'Oviraptor',
            species: 'O. philoceratops'
        }
    },
    {
        id: 'protoceratops',
        name: 'Protoceratops',
        scientificName: 'Protoceratops andrewsi',
        commonName: 'Protoceratops',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '75 - 71 million years ago',
        diet: 'Herbivore',
        length: '1.8 meters',
        weight: '180 kg',
        location: 'Mongolia, China',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Protoceratops_BW.jpg',
        imageCaption: 'Reconstruction of Protoceratops',
        description: `Protoceratops was a small ceratopsian dinosaur, an early relative of Triceratops. Unlike its famous descendant, Protoceratops lacked horns but had a distinctive neck frill and a powerful beak.

Protoceratops is one of the best-known dinosaurs thanks to numerous fossils from the Gobi Desert, including eggs, juveniles, and adults. This has allowed scientists to study its growth and development in detail.

The famous "Fighting Dinosaurs" fossil preserves a Protoceratops locked in combat with a Velociraptor, both killed when a sand dune collapsed on them. This remarkable fossil provides direct evidence of predator-prey interactions.

Some scientists have suggested that Protoceratops fossils may have inspired the griffin legends of Central Asian cultures. The beaked skull and four-legged body could resemble an eagle-lion hybrid to ancient observers.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Protoceratopsidae',
            genus: 'Protoceratops',
            species: 'P. andrewsi'
        }
    },
    {
        id: 'quetzalcoatlus',
        name: 'Quetzalcoatlus',
        scientificName: 'Quetzalcoatlus northropi',
        commonName: 'Quetzalcoatlus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '68 - 66 million years ago',
        diet: 'Carnivore',
        length: '3 meters (body)',
        weight: '200 - 250 kg',
        location: 'North America',
        wingspan: '10 - 11 meters',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Quetzalcoatlus_BW.jpg',
        imageCaption: 'Reconstruction of Quetzalcoatlus',
        description: `Quetzalcoatlus was one of the largest flying animals ever to exist, with a wingspan that may have exceeded 10 meters. Named after the Aztec feathered serpent god, this pterosaur would have been a spectacular sight in Late Cretaceous skies.

Despite its enormous size, Quetzalcoatlus was lightly built with hollow bones, weighing only about 200-250 kg. It had an extremely long neck and a toothless, spear-like beak that could reach 2.5 meters in length.

Recent research suggests Quetzalcoatlus spent much of its time stalking prey on the ground, similar to a modern stork. Its long legs and neck were well-suited for snatching small animals from the ground. It may have scavenged from carcasses as well.

Launching into flight was likely accomplished by a powerful leap using all four limbs. Once airborne, Quetzalcoatlus could soar for thousands of kilometers using thermals, potentially crossing continents.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Pterosauria',
            family: 'Azhdarchidae',
            genus: 'Quetzalcoatlus',
            species: 'Q. northropi'
        }
    },
    {
        id: 'giganotosaurus',
        name: 'Giganotosaurus',
        scientificName: 'Giganotosaurus carolinii',
        commonName: 'Giganotosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '99 - 97 million years ago',
        diet: 'Carnivore',
        length: '12 - 13 meters',
        weight: '6,000 - 8,000 kg',
        location: 'Argentina',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Giganotosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Giganotosaurus',
        description: `Giganotosaurus was one of the largest land predators ever to exist, rivaling and possibly exceeding Tyrannosaurus rex in length. This South American giant lived about 30 million years before T. rex.

Unlike T. rex's bone-crushing jaws, Giganotosaurus had a narrower skull with blade-like teeth designed for slicing flesh. It may have hunted by making slashing bites that caused prey to bleed out rather than killing with a single crushing bite.

Giganotosaurus lived alongside enormous sauropod dinosaurs like Argentinosaurus, one of the largest animals ever. Some scientists believe Giganotosaurus may have hunted these giants in groups, though direct evidence for pack hunting is limited.

The discovery of Giganotosaurus in 1993 excited paleontologists because it showed that the theropod arms race for size had occurred independently in multiple dinosaur lineages on different continents.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Carcharodontosauridae',
            genus: 'Giganotosaurus',
            species: 'G. carolinii'
        }
    },

    // ==================== MORE QUATERNARY ====================
    {
        id: 'dire-wolf',
        name: 'Dire Wolf',
        scientificName: 'Aenocyon dirus',
        commonName: 'Dire Wolf',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '125,000 - 9,500 years ago',
        diet: 'Carnivore',
        length: '1.5 - 1.8 meters',
        weight: '60 - 80 kg',
        location: 'North and South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Dire_wolf_La_Brea.jpg',
        imageCaption: 'Dire Wolf skeleton from La Brea Tar Pits',
        description: `The Dire Wolf was a large carnivore that roamed the Americas during the Pleistocene. Despite its name and appearance, recent genetic studies show it was not closely related to modern gray wolves but belonged to a separate evolutionary lineage.

Dire Wolves were larger and more robust than modern wolves, with more powerful jaws and teeth adapted for crushing bone. They likely hunted large prey like bison, horses, and camels that were common during the Ice Age.

The La Brea Tar Pits in Los Angeles have yielded over 4,000 Dire Wolf individuals, more than any other mammal at the site. This suggests Dire Wolves were social animals that gathered around trapped prey, sometimes becoming trapped themselves.

Dire Wolves went extinct approximately 9,500 years ago, possibly due to competition with smaller, more adaptable wolves and the disappearance of their large prey animals at the end of the Ice Age.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Carnivora',
            family: 'Canidae',
            genus: 'Aenocyon',
            species: 'A. dirus'
        }
    },
    {
        id: 'cave-bear',
        name: 'Cave Bear',
        scientificName: 'Ursus spelaeus',
        commonName: 'Cave Bear',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '400,000 - 24,000 years ago',
        diet: 'Omnivore/Herbivore',
        length: '2.7 - 3.5 meters',
        weight: '400 - 1,000 kg',
        location: 'Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Ursus_spelaeus_Sergiodlarosa.jpg',
        imageCaption: 'Reconstruction of Cave Bear',
        description: `The Cave Bear was one of the largest bears ever to exist, named for the numerous remains found in European caves. These massive animals used caves for hibernation, and many died there during harsh winters.

Despite their fearsome size, Cave Bears were primarily herbivorous, with teeth and skull adaptations for processing tough plant material. Their diet consisted mainly of grasses, herbs, and other vegetation.

Cave Bear remains have been found with evidence of Neanderthal interaction, including possible ritual arrangements of skulls. Some caves contain hundreds of Cave Bear skeletons accumulated over thousands of years.

Cave Bears went extinct around 24,000 years ago, possibly due to competition for cave space with humans, climate change reducing their preferred vegetation, and the loss of suitable habitat during the last glacial maximum.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Carnivora',
            family: 'Ursidae',
            genus: 'Ursus',
            species: 'U. spelaeus'
        }
    },
    {
        id: 'cave-lion',
        name: 'Cave Lion',
        scientificName: 'Panthera spelaea',
        commonName: 'European Cave Lion',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '370,000 - 12,000 years ago',
        diet: 'Carnivore',
        length: '2.1 - 2.5 meters',
        weight: '270 - 320 kg',
        location: 'Europe, Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Panthera_leo_spelaea.jpg',
        imageCaption: 'Reconstruction of Cave Lion',
        description: `The Cave Lion was one of the largest cats ever to exist, about 25% larger than modern African lions. Despite its name, it did not live in caves but was named for the abundant remains found in cave deposits.

Cave Lions were apex predators of the Ice Age, hunting large herbivores including reindeer, bison, and wild horses. Cave paintings show they may have had faint stripes or spots and males may have had only small manes or no manes at all.

Frozen Cave Lion cubs found in Siberian permafrost have preserved incredible details including fur, whiskers, and even milk teeth. These specimens have provided valuable DNA for understanding their relationships to modern lions.

The Cave Lion went extinct around 12,000 years ago, likely due to the decline of large prey animals at the end of the Ice Age and possible hunting pressure from humans.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Carnivora',
            family: 'Felidae',
            genus: 'Panthera',
            species: 'P. spelaea'
        }
    },
    {
        id: 'woolly-rhino',
        name: 'Woolly Rhinoceros',
        scientificName: 'Coelodonta antiquitatis',
        commonName: 'Woolly Rhino',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '3.6 million - 14,000 years ago',
        diet: 'Herbivore',
        length: '3.5 - 4 meters',
        weight: '1,800 - 2,700 kg',
        location: 'Europe, Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Woolly_rhinoceros.jpg',
        imageCaption: 'Reconstruction of Woolly Rhinoceros',
        description: `The Woolly Rhinoceros was a large herbivore adapted to the cold grasslands of Ice Age Europe and Asia. Like its cousin the Woolly Mammoth, it was covered in thick fur to survive frigid temperatures.

The Woolly Rhino had two horns, with the front horn reaching up to 1 meter in length. Unlike modern rhino horns, these were flattened from side to side and may have been used to sweep snow away from vegetation.

Preserved Woolly Rhinos found in Siberian permafrost and oil seeps have revealed details of their appearance, including their thick, shaggy coat ranging from light brown to reddish. Cave paintings confirm these observations.

The species went extinct around 14,000 years ago. Climate change eliminating their preferred grassland habitat was likely the primary cause, though hunting by humans may have contributed to their decline.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Perissodactyla',
            family: 'Rhinocerotidae',
            genus: 'Coelodonta',
            species: 'C. antiquitatis'
        }
    },
    {
        id: 'irish-elk',
        name: 'Irish Elk',
        scientificName: 'Megaloceros giganteus',
        commonName: 'Giant Deer',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '400,000 - 7,700 years ago',
        diet: 'Herbivore',
        length: '2.1 meters (shoulder height)',
        weight: '450 - 700 kg',
        location: 'Europe, Asia, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Megaloceros_giganteus.jpg',
        imageCaption: 'Skeleton of Irish Elk',
        description: `The Irish Elk possessed the largest antlers of any deer species ever, spanning up to 3.65 meters from tip to tip and weighing up to 40 kg. Despite its name, it was neither exclusively Irish nor an elk, but a giant deer found across Eurasia.

These enormous antlers were shed and regrown annually, requiring immense amounts of calcium and phosphorus. The antlers were likely used for display and competing with other males for mates, similar to modern deer.

The name "Irish Elk" comes from the abundance of well-preserved specimens found in Irish bogs. The acidic, oxygen-poor conditions preserved skeletons and even antlers in remarkable detail.

The Irish Elk went extinct around 7,700 years ago, with the last populations surviving in Siberia. The cause of extinction is debated but likely involved climate change affecting their habitat and food sources.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Artiodactyla',
            family: 'Cervidae',
            genus: 'Megaloceros',
            species: 'M. giganteus'
        }
    },

    // ==================== MORE TRIASSIC ====================
    {
        id: 'eoraptor',
        name: 'Eoraptor',
        scientificName: 'Eoraptor lunensis',
        commonName: 'Eoraptor',
        period: 'triassic',
        era: 'Mesozoic',
        years: '231 million years ago',
        diet: 'Omnivore',
        length: '1 meter',
        weight: '10 kg',
        location: 'Argentina',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Eoraptor_BW.jpg',
        imageCaption: 'Reconstruction of Eoraptor',
        description: `Eoraptor is one of the earliest known dinosaurs, a small bipedal animal that lived during the Late Triassic period. Its name means "dawn thief," reflecting its position near the base of the dinosaur family tree.

This small dinosaur had a mix of primitive and advanced features, making its exact classification debated. Some scientists consider it a very early theropod, while others place it near the base of the sauropodomorph lineage.

Eoraptor had small, leaf-shaped teeth at the front of its jaw and serrated teeth further back, suggesting an omnivorous diet. It likely ate small animals, insects, and plants.

The discovery of Eoraptor in Argentina's Ischigualasto Formation, alongside other early dinosaurs, has made this region crucial for understanding dinosaur origins. The Triassic rocks here preserve the moment when dinosaurs first appeared.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Eoraptorinae',
            genus: 'Eoraptor',
            species: 'E. lunensis'
        }
    },
    {
        id: 'plateosaurus',
        name: 'Plateosaurus',
        scientificName: 'Plateosaurus engelhardti',
        commonName: 'Plateosaurus',
        period: 'triassic',
        era: 'Mesozoic',
        years: '214 - 204 million years ago',
        diet: 'Herbivore',
        length: '5 - 10 meters',
        weight: '600 - 4,000 kg',
        location: 'Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Plateosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Plateosaurus',
        description: `Plateosaurus was one of the first large dinosaurs, an early sauropodomorph that was the largest land animal of its time. It walked on two legs but may have dropped to all fours when feeding.

With its long neck and small head filled with leaf-shaped teeth, Plateosaurus was adapted for browsing on vegetation. It was a distant ancestor of the giant sauropods like Brachiosaurus that would dominate the Jurassic.

Mass death assemblages of Plateosaurus have been found in Germany and Switzerland, where individuals became trapped in mud while crossing floodplains. Over 100 skeletons have been recovered from a single quarry.

Plateosaurus shows remarkable variation in size between individuals of the same age, a pattern called developmental plasticity. This flexibility may have helped the species survive in unpredictable Late Triassic environments.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Plateosauridae',
            genus: 'Plateosaurus',
            species: 'P. engelhardti'
        }
    },

    // ==================== MORE NEOGENE ====================
    {
        id: 'deinotherium',
        name: 'Deinotherium',
        scientificName: 'Deinotherium giganteum',
        commonName: 'Deinotherium',
        period: 'neogene',
        era: 'Cenozoic',
        years: '11 - 5 million years ago',
        diet: 'Herbivore',
        length: '4 meters (shoulder height)',
        weight: '10,000 - 14,000 kg',
        location: 'Europe, Asia, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Deinotherium_BW.jpg',
        imageCaption: 'Reconstruction of Deinotherium',
        description: `Deinotherium was one of the largest land mammals ever to exist, an elephant relative with distinctive downward-curving tusks on its lower jaw. Its name means "terrible beast."

Unlike modern elephants with upward-curving tusks, Deinotherium's tusks curved downward and backward. These unusual tusks may have been used for stripping bark from trees, digging for roots, or displays of dominance.

Deinotherium was taller at the shoulder than modern African elephants but had a shorter trunk. It lived in forests and woodland environments across Africa, Europe, and Asia for over 20 million years.

Early human ancestors like Homo erectus likely encountered Deinotherium in Africa. The species went extinct around 1 million years ago, possibly due to climate change reducing its forest habitat.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Proboscidea',
            family: 'Deinotheriidae',
            genus: 'Deinotherium',
            species: 'D. giganteum'
        }
    },
    {
        id: 'amphicyon',
        name: 'Amphicyon',
        scientificName: 'Amphicyon major',
        commonName: 'Bear Dog',
        period: 'neogene',
        era: 'Cenozoic',
        years: '20 - 9 million years ago',
        diet: 'Carnivore',
        length: '2.5 meters',
        weight: '200 - 600 kg',
        location: 'North America, Europe, Asia, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/76/Amphicyon_major.jpg',
        imageCaption: 'Reconstruction of Amphicyon',
        description: `Amphicyon, commonly known as a bear dog, was neither a bear nor a dog but belonged to an extinct family of carnivores. It combined features of both groups, with a dog-like head and bear-like body.

These powerful predators were among the largest land carnivores of the Miocene epoch. They had strong jaws capable of crushing bone and powerful limbs for running down prey or overpowering it.

Bear dogs were successful predators that spread across multiple continents. Different species filled various ecological niches, from pursuit predators to ambush hunters to bone-crushing scavengers.

The extinction of bear dogs around 9 million years ago may have been caused by competition with true dogs (canids) and true bears (ursids), which evolved to fill similar ecological roles more efficiently.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Carnivora',
            family: 'Amphicyonidae',
            genus: 'Amphicyon',
            species: 'A. major'
        }
    },

    // ==================== MORE CREATURES (Various Periods) ====================
    {
        id: 'wiwaxia',
        name: 'Wiwaxia',
        scientificName: 'Wiwaxia corrugata',
        commonName: 'Wiwaxia',
        period: 'cambrian',
        era: 'Paleozoic',
        years: '510 - 500 million years ago',
        diet: 'Detritivore',
        length: '2 - 5 cm',
        weight: 'Unknown',
        location: 'Canada, China',
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Wiwaxia_BW.jpg',
        imageCaption: 'Reconstruction of Wiwaxia',
        description: `Wiwaxia was a bizarre armored creature from the Cambrian period, covered in overlapping scales and long defensive spines. Its unusual appearance has made it difficult to classify in the animal kingdom.

The body of Wiwaxia was protected by rows of leaf-shaped scales called sclerites, while two rows of long spines projected upward from its back. These defenses likely protected it from predators like Anomalocaris.

Wiwaxia had a feeding apparatus similar to the radula of mollusks, suggesting it may be related to them. It probably crawled along the seafloor, scraping up algae and organic matter with its radula.

Recent studies have placed Wiwaxia as a stem-group mollusk, helping to fill in the early evolutionary history of snails, clams, and their relatives. It represents the diversity of body plans that evolved during the Cambrian explosion.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Mollusca (stem)',
            class: 'Unknown',
            order: 'Unknown',
            family: 'Wiwaxiidae',
            genus: 'Wiwaxia',
            species: 'W. corrugata'
        }
    },
    {
        id: 'cephalaspis',
        name: 'Cephalaspis',
        scientificName: 'Cephalaspis lyelli',
        commonName: 'Cephalaspis',
        period: 'devonian',
        era: 'Paleozoic',
        years: '415 - 398 million years ago',
        diet: 'Detritivore',
        length: '15 - 30 cm',
        weight: 'Unknown',
        location: 'Europe, North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Cephalaspis_BW.jpg',
        imageCaption: 'Reconstruction of Cephalaspis',
        description: `Cephalaspis was a jawless fish with a distinctive horseshoe-shaped head shield. It was part of a group called ostracoderms, which were among the earliest vertebrates but lacked jaws.

The head shield of Cephalaspis was covered in sensory fields that could detect electric fields and water movements, helping it locate prey buried in sediment. It had no jaws, instead sucking up food from the seafloor.

Cephalaspis lived in freshwater rivers and lakes during the Devonian period. It was a bottom-dweller that fed on organic matter and small invertebrates in the sediment.

Despite lacking jaws, ostracoderms like Cephalaspis were successful for millions of years. However, they were eventually outcompeted by jawed fish and went extinct by the end of the Devonian.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Osteostraci',
            order: 'Cephalaspidiformes',
            family: 'Cephalaspididae',
            genus: 'Cephalaspis',
            species: 'C. lyelli'
        }
    },
    {
        id: 'hylonomus',
        name: 'Hylonomus',
        scientificName: 'Hylonomus lyelli',
        commonName: 'Hylonomus',
        period: 'carboniferous',
        era: 'Paleozoic',
        years: '312 million years ago',
        diet: 'Insectivore',
        length: '20 cm',
        weight: 'Unknown',
        location: 'Canada (Nova Scotia)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Hylonomus_BW.jpg',
        imageCaption: 'Reconstruction of Hylonomus',
        description: `Hylonomus is one of the oldest known reptiles, representing an important step in vertebrate evolution. These small lizard-like animals were the first vertebrates to be fully independent of water for reproduction.

Hylonomus laid amniotic eggs with protective shells, allowing it to reproduce entirely on land unlike amphibians. This innovation opened up new ecological opportunities that would eventually lead to the dominance of reptiles.

Fossils of Hylonomus have been found inside fossilized tree stumps in Nova Scotia. The animals apparently fell into or entered hollow stumps and became trapped, creating natural death assemblages.

Though small and superficially lizard-like, Hylonomus was not a true lizard. It was a basal reptile from which many later groups, including dinosaurs and eventually mammals, would evolve.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Protorothyrididae',
            family: 'Protorothyrididae',
            genus: 'Hylonomus',
            species: 'H. lyelli'
        }
    },
    {
        id: 'scutosaurus',
        name: 'Scutosaurus',
        scientificName: 'Scutosaurus karpinskii',
        commonName: 'Scutosaurus',
        period: 'permian',
        era: 'Paleozoic',
        years: '260 - 254 million years ago',
        diet: 'Herbivore',
        length: '2.5 - 3 meters',
        weight: '500 kg',
        location: 'Russia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Scutosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Scutosaurus',
        description: `Scutosaurus was a large pareiasaur, one of the first truly large land herbivores. Its heavily armored body was covered in bony plates called osteoderms, giving it its name meaning "shield lizard."

This barrel-bodied animal had a small head with leaf-shaped teeth adapted for eating tough vegetation. Bony projections on its cheeks and chin may have been used for display or defense.

Scutosaurus lived in what is now Russia during the Late Permian, a time when much of the Earth's landmasses were joined in the supercontinent Pangaea. It would have been one of the largest animals in its ecosystem.

Pareiasaurs like Scutosaurus went extinct during the Permian-Triassic extinction event, the largest mass extinction in Earth's history. Some scientists believe they may be related to the ancestors of turtles.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Procolophonomorpha',
            family: 'Pareiasauridae',
            genus: 'Scutosaurus',
            species: 'S. karpinskii'
        }
    },
    {
        id: 'nothosaurus',
        name: 'Nothosaurus',
        scientificName: 'Nothosaurus mirabilis',
        commonName: 'Nothosaurus',
        period: 'triassic',
        era: 'Mesozoic',
        years: '240 - 210 million years ago',
        diet: 'Carnivore (fish)',
        length: '4 meters',
        weight: '80 - 150 kg',
        location: 'Europe, Middle East, China, North Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Nothosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Nothosaurus',
        description: `Nothosaurus was a semi-aquatic marine reptile that lived during the Triassic period. It had a long neck, elongated body, and webbed feet adapted for swimming, though it likely spent time on land as well.

The jaws of Nothosaurus were filled with long, interlocking teeth perfect for catching slippery fish. Its lifestyle was probably similar to modern seals, hunting in the water but resting and breeding on shore.

Nothosaurus belonged to a group called nothosaurs, which were among the first reptiles to return to the sea after vertebrates had evolved to live on land. They were related to the plesiosaurs that would later dominate Mesozoic seas.

Fossils of Nothosaurus are common in Triassic marine rocks around the world. Some sites have preserved hundreds of individuals, suggesting they may have gathered in groups.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Nothosauroidea',
            family: 'Nothosauridae',
            genus: 'Nothosaurus',
            species: 'N. mirabilis'
        }
    },
    {
        id: 'tanystropheus',
        name: 'Tanystropheus',
        scientificName: 'Tanystropheus longobardicus',
        commonName: 'Tanystropheus',
        period: 'triassic',
        era: 'Mesozoic',
        years: '247 - 235 million years ago',
        diet: 'Carnivore (fish)',
        length: '6 meters',
        weight: '140 kg',
        location: 'Europe, Middle East, China',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Tanystropheus_BW.jpg',
        imageCaption: 'Reconstruction of Tanystropheus',
        description: `Tanystropheus is one of the strangest reptiles ever discovered, with a neck longer than its body and tail combined. This extraordinary neck contained only 13 vertebrae, each extremely elongated.

The purpose of such an extreme neck has puzzled scientists for decades. Recent research suggests Tanystropheus was aquatic, using its long neck to ambush fish while its body remained hidden.

Despite its aquatic lifestyle, Tanystropheus was not a good swimmer. Its neck was relatively rigid and could not coil like a snake. It probably hunted by stealth rather than pursuit.

Fossils show that Tanystropheus came in two size forms, once thought to be separate species. Recent studies suggest they represent males and females, or possibly two species that lived in the same areas.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Tanystropheidae',
            family: 'Tanystropheidae',
            genus: 'Tanystropheus',
            species: 'T. longobardicus'
        }
    },
    {
        id: 'liopleurodon',
        name: 'Liopleurodon',
        scientificName: 'Liopleurodon ferox',
        commonName: 'Liopleurodon',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '166 - 155 million years ago',
        diet: 'Carnivore',
        length: '5 - 7 meters',
        weight: '1,000 - 1,700 kg',
        location: 'Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Liopleurodon_BW.jpg',
        imageCaption: 'Reconstruction of Liopleurodon',
        description: `Liopleurodon was a large pliosaur, a type of short-necked marine reptile that was one of the apex predators of Jurassic seas. Its name means "smooth-sided teeth."

Despite popular depictions showing it at enormous sizes, actual Liopleurodon specimens suggest a length of 5-7 meters. It was still a formidable predator with powerful jaws and large, conical teeth.

Liopleurodon propelled itself through the water using four large flippers in a manner similar to sea lions today. This allowed for precise maneuvering when hunting prey.

As an apex predator, Liopleurodon would have hunted fish, squid, and other marine reptiles. Bite marks on ichthyosaur bones suggest pliosaurs like Liopleurodon preyed on these marine reptiles.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Plesiosauria',
            family: 'Pliosauridae',
            genus: 'Liopleurodon',
            species: 'L. ferox'
        }
    },
    {
        id: 'plesiosaurus',
        name: 'Plesiosaurus',
        scientificName: 'Plesiosaurus dolichodeirus',
        commonName: 'Plesiosaurus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '201 - 175 million years ago',
        diet: 'Carnivore (fish)',
        length: '3.5 meters',
        weight: '450 kg',
        location: 'Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Plesiosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Plesiosaurus',
        description: `Plesiosaurus was the first described member of the plesiosaur family, a group of marine reptiles with long necks, small heads, and paddle-like flippers. Mary Anning discovered the first complete skeleton in 1823.

The long neck of Plesiosaurus contained about 40 vertebrae, allowing it to strike quickly at passing fish. Its body was broad and turtle-like, powered through the water by four large flippers.

Plesiosaurs have inspired legends of sea monsters throughout history, and their body plan has been compared to descriptions of the Loch Ness Monster. However, plesiosaurs were marine animals that went extinct 66 million years ago.

Plesiosaurus gave birth to live young rather than laying eggs on shore. A fossil of a pregnant plesiosaur shows they had few offspring but provided extensive parental care.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Plesiosauria',
            family: 'Plesiosauridae',
            genus: 'Plesiosaurus',
            species: 'P. dolichodeirus'
        }
    },
    {
        id: 'elasmosaurus',
        name: 'Elasmosaurus',
        scientificName: 'Elasmosaurus platyurus',
        commonName: 'Elasmosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '80 million years ago',
        diet: 'Carnivore (fish)',
        length: '10 - 14 meters',
        weight: '2,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Elasmosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Elasmosaurus',
        description: `Elasmosaurus had one of the longest necks of any animal ever, containing over 70 vertebrae. Its neck alone was about half its total body length, reaching up to 7 meters long.

This extreme anatomy was initially confusing to scientists. Edward Cope famously reconstructed it with the head on the wrong end, placing it on the tail before being corrected.

Elasmosaurus swam in the shallow seas that covered central North America during the Late Cretaceous. Despite its long neck, recent research suggests it could not raise its head high above water like a swan.

The long neck likely helped Elasmosaurus ambush fish, allowing its head to approach prey while its large body remained at a distance. Small teeth helped grip slippery fish before swallowing them whole.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Plesiosauria',
            family: 'Elasmosauridae',
            genus: 'Elasmosaurus',
            species: 'E. platyurus'
        }
    },
    {
        id: 'sarcosuchus',
        name: 'Sarcosuchus',
        scientificName: 'Sarcosuchus imperator',
        commonName: 'SuperCroc',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '112 million years ago',
        diet: 'Carnivore',
        length: '11 - 12 meters',
        weight: '8,000 kg',
        location: 'Africa, South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Sarcosuchus_BW.jpg',
        imageCaption: 'Reconstruction of Sarcosuchus',
        description: `Sarcosuchus, nicknamed "SuperCroc," was one of the largest crocodile-like creatures ever to exist. At nearly 12 meters long and weighing around 8 tonnes, it dwarfed any modern crocodilian.

This massive predator had a distinctive bulbous expansion at the end of its snout called a bulla, whose function is unclear but may have enhanced its sense of smell or produced sounds.

Despite its crocodile-like appearance, Sarcosuchus was not a true crocodile but a distant relative. It lived in rivers and lakes of what is now the Sahara Desert, which was a lush floodplain 112 million years ago.

Sarcosuchus likely preyed on large fish and any dinosaurs unfortunate enough to approach the water's edge. Its enormous size would have made it a serious threat to even medium-sized dinosaurs.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Crocodylomorpha',
            family: 'Pholidosauridae',
            genus: 'Sarcosuchus',
            species: 'S. imperator'
        }
    },
    {
        id: 'argentavis',
        name: 'Argentavis',
        scientificName: 'Argentavis magnificens',
        commonName: 'Giant Teratorn',
        period: 'neogene',
        era: 'Cenozoic',
        years: '6 - 5 million years ago',
        diet: 'Carnivore/Scavenger',
        length: '1.5 meters (body)',
        weight: '70 - 80 kg',
        location: 'Argentina',
        wingspan: '6 - 7 meters',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Argentavis_BW.jpg',
        imageCaption: 'Reconstruction of Argentavis',
        description: `Argentavis was the largest flying bird ever discovered, with a wingspan of up to 7 meters. This giant teratorn weighed about 70 kg, approaching the theoretical limit for powered flight.

With such a large body, Argentavis relied heavily on thermal soaring like modern condors, using rising air currents to stay aloft with minimal effort. It could glide for hours while searching for food.

Argentavis was likely primarily a scavenger, feeding on carcasses of the large mammals that roamed South America during the Miocene. Its hooked beak was suited for tearing flesh from dead animals.

Taking off was probably the most challenging part of flight for Argentavis. It likely needed to run downhill or launch from elevated areas to become airborne, as its wing loading was too high for a standing takeoff.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Aves',
            order: 'Cathartiformes',
            family: 'Teratornithidae',
            genus: 'Argentavis',
            species: 'A. magnificens'
        }
    },
    {
        id: 'andrewsarchus',
        name: 'Andrewsarchus',
        scientificName: 'Andrewsarchus mongoliensis',
        commonName: 'Andrewsarchus',
        period: 'paleogene',
        era: 'Cenozoic',
        years: '45 - 36 million years ago',
        diet: 'Carnivore/Omnivore',
        length: '3.4 meters',
        weight: '450 - 1,000 kg',
        location: 'Mongolia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Andrewsarchus_BW.jpg',
        imageCaption: 'Reconstruction of Andrewsarchus',
        description: `Andrewsarchus may have been the largest land-dwelling mammalian carnivore ever, known only from a single enormous skull measuring 83 cm long. Its full appearance remains speculative.

Despite often being depicted as a giant predator, Andrewsarchus was closely related to hippos and whales, not to dogs or bears. Its teeth suggest an omnivorous diet that may have included carrion, shellfish, and plants.

The massive skull was discovered in Mongolia in 1923 by an expedition led by Roy Chapman Andrews, for whom it was named. No other body parts have ever been found.

Reconstructions of Andrewsarchus vary widely depending on which living relatives scientists use as models. Some depict it as wolf-like, others as more pig-like or hyena-like in body form.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Artiodactyla',
            family: 'Triisodontidae',
            genus: 'Andrewsarchus',
            species: 'A. mongoliensis'
        }
    },
    {
        id: 'entelodon',
        name: 'Entelodon',
        scientificName: 'Entelodon magnus',
        commonName: 'Terminator Pig',
        period: 'paleogene',
        era: 'Cenozoic',
        years: '37 - 24 million years ago',
        diet: 'Omnivore',
        length: '2 meters',
        weight: '500 - 900 kg',
        location: 'Europe, Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Entelodon_BW.jpg',
        imageCaption: 'Reconstruction of Entelodon',
        description: `Entelodon, nicknamed "terminator pig" or "hell pig," was a large omnivore that looked like a demonic wild boar. Despite their pig-like appearance, entelodonts were more closely related to hippos and whales.

These intimidating animals had massive heads with bony lumps and flanges, powerful jaws, and teeth adapted for both tearing meat and crushing bone. They likely ate anything they could catch or scavenge.

Entelodon skulls often show healed wounds from fights with other entelodonts, suggesting violent combat for territory or mates. Their thick skulls and facial flanges may have evolved partly for this purpose.

Entelodonts were successful predators and scavengers across the Northern Hemisphere for millions of years before being replaced by more specialized carnivores like bears and dogs.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Artiodactyla',
            family: 'Entelodontidae',
            genus: 'Entelodon',
            species: 'E. magnus'
        }
    },
    {
        id: 'hyaenodon',
        name: 'Hyaenodon',
        scientificName: 'Hyaenodon horridus',
        commonName: 'Hyaenodon',
        period: 'paleogene',
        era: 'Cenozoic',
        years: '41 - 21 million years ago',
        diet: 'Carnivore',
        length: '1.2 - 3 meters',
        weight: '40 - 500 kg',
        location: 'North America, Europe, Asia, Africa',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Hyaenodon_BW.jpg',
        imageCaption: 'Reconstruction of Hyaenodon',
        description: `Hyaenodon was a successful genus of predatory mammals that dominated the carnivore niches across the Northern Hemisphere for about 20 million years. Despite its name meaning "hyena tooth," it was not related to hyenas.

These animals belonged to the Hyaenodontidae, an extinct family of carnivorous mammals. They had powerful jaws with large, blade-like teeth specialized for slicing meat, similar to modern hyenas.

Hyaenodon species varied greatly in size, from wolf-sized to larger than any living terrestrial carnivore. Different species filled different ecological niches across four continents.

The success of Hyaenodon eventually ended as more modern carnivores like dogs, cats, and bears evolved and competed for the same resources. The last hyaenodonts went extinct around 21 million years ago.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Hyaenodonta',
            family: 'Hyaenodontidae',
            genus: 'Hyaenodon',
            species: 'H. horridus'
        }
    },
    {
        id: 'gigantopithecus',
        name: 'Gigantopithecus',
        scientificName: 'Gigantopithecus blacki',
        commonName: 'Giant Ape',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '2 million - 300,000 years ago',
        diet: 'Herbivore',
        length: '3 meters (standing height)',
        weight: '200 - 300 kg',
        location: 'China, Vietnam, India',
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Gigantopithecus_blacki.png',
        imageCaption: 'Reconstruction of Gigantopithecus',
        description: `Gigantopithecus was the largest ape ever to exist, standing up to 3 meters tall and weighing as much as 300 kg. Known only from teeth and jaw fragments, its full appearance remains uncertain.

This giant ape was related to modern orangutans and lived in the forests of Southeast Asia. Its massive teeth suggest a diet of tough, fibrous plants, possibly including bamboo like modern giant pandas.

Gigantopithecus coexisted with Homo erectus and possibly early Homo sapiens. Some researchers have suggested it may be the basis for legends of the Yeti or Bigfoot, though these claims are speculative.

The extinction of Gigantopithecus around 300,000 years ago was likely caused by climate change that reduced the forests it depended on. As forests shrank, this giant ape may have been unable to find enough food.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Primates',
            family: 'Hominidae',
            genus: 'Gigantopithecus',
            species: 'G. blacki'
        }
    },
    {
        id: 'ground-sloth-north',
        name: 'Shasta Ground Sloth',
        scientificName: 'Nothrotheriops shastensis',
        commonName: 'Shasta Ground Sloth',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '1.8 million - 11,000 years ago',
        diet: 'Herbivore',
        length: '2.7 meters',
        weight: '250 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Nothrotheriops_BW.jpg',
        imageCaption: 'Reconstruction of Shasta Ground Sloth',
        description: `The Shasta Ground Sloth was a medium-sized ground sloth that lived in western North America. Unlike its giant cousin Megatherium, this species was "only" bear-sized but still impressive.

Remarkable preservation in desert caves has provided extraordinary detail about this sloth's life. Dried dung, hair, and even skin have been found, revealing its diet of desert plants like Joshua trees and agave.

One cave in Nevada contained sloth dung accumulated over 30,000 years, providing a record of climate and vegetation changes. The dung preserved seeds, pollen, and plant fragments.

The Shasta Ground Sloth went extinct around 11,000 years ago, coinciding with the arrival of humans in North America and the end of the last Ice Age.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Pilosa',
            family: 'Nothrotheriidae',
            genus: 'Nothrotheriops',
            species: 'N. shastensis'
        }
    },
    {
        id: 'american-lion',
        name: 'American Lion',
        scientificName: 'Panthera atrox',
        commonName: 'American Lion',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '340,000 - 11,000 years ago',
        diet: 'Carnivore',
        length: '1.6 - 2.5 meters',
        weight: '235 - 420 kg',
        location: 'North America, South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Panthera_atrox_Sergiodlarosa.jpg',
        imageCaption: 'Reconstruction of American Lion',
        description: `The American Lion was one of the largest cats ever to exist, about 25% larger than modern African lions. It was a top predator in Pleistocene North America, hunting large herbivores like bison and horses.

Despite its name, the American Lion may have been more closely related to jaguars than to modern lions. Its exact relationships are still debated by scientists.

Over 100 American Lion specimens have been recovered from the La Brea Tar Pits in Los Angeles. Unlike wolves, relatively few lions became trapped, suggesting they were more cautious hunters.

The American Lion went extinct around 11,000 years ago, likely due to the disappearance of large prey animals and possible competition with humans.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Carnivora',
            family: 'Felidae',
            genus: 'Panthera',
            species: 'P. atrox'
        }
    },
    {
        id: 'daeodon',
        name: 'Daeodon',
        scientificName: 'Daeodon shoshonensis',
        commonName: 'Hell Pig',
        period: 'neogene',
        era: 'Cenozoic',
        years: '29 - 19 million years ago',
        diet: 'Omnivore',
        length: '3 meters',
        weight: '600 - 900 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Daeodon_BW.jpg',
        imageCaption: 'Reconstruction of Daeodon',
        description: `Daeodon was the largest of the entelodonts, massive pig-like omnivores that terrorized North America during the Oligocene and Miocene epochs. Standing nearly 2 meters tall at the shoulder, it was a formidable animal.

Like other entelodonts, Daeodon had a massive skull with bony bumps and flanges. Its teeth show it was an opportunistic omnivore, capable of eating meat, crushing bones, and consuming plant material.

Bone damage patterns suggest Daeodon was an aggressive animal that engaged in violent confrontations with others of its kind. Many skulls show healed bite marks from other entelodonts.

Daeodon was the last and largest of the entelodonts. After its extinction around 19 million years ago, no similar large omnivorous mammals would exist in North America until pigs were introduced by humans.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Artiodactyla',
            family: 'Entelodontidae',
            genus: 'Daeodon',
            species: 'D. shoshonensis'
        }
    },
    {
        id: 'livyatan',
        name: 'Livyatan',
        scientificName: 'Livyatan melvillei',
        commonName: 'Leviathan Whale',
        period: 'neogene',
        era: 'Cenozoic',
        years: '12 - 9 million years ago',
        diet: 'Carnivore',
        length: '13 - 17 meters',
        weight: '50,000 kg',
        location: 'Peru, Chile, Argentina',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Livyatan_BW.jpg',
        imageCaption: 'Reconstruction of Livyatan',
        description: `Livyatan was a giant sperm whale with enormous teeth, named after the biblical sea monster Leviathan and author Herman Melville of "Moby Dick" fame. It was one of the largest predatory whales ever.

Unlike modern sperm whales that have teeth only in their lower jaw, Livyatan had functional teeth in both jaws, some reaching 36 cm in length. These massive teeth suggest it was an active predator rather than a squid-sucker.

Livyatan likely preyed on large marine animals including baleen whales, seals, and possibly even other predators like sharks. It shared its ocean habitat with Megalodon, and the two may have competed for similar prey.

The discovery of Livyatan in 2008 revealed that the Miocene oceans contained multiple apex predators of enormous size. Its extinction may be related to changes in prey availability as oceans cooled.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Cetacea',
            family: 'Physeteridae',
            genus: 'Livyatan',
            species: 'L. melvillei'
        }
    },

    // ==================== FINAL BATCH ====================
    {
        id: 'pikaia',
        name: 'Pikaia',
        scientificName: 'Pikaia gracilens',
        commonName: 'Pikaia',
        period: 'cambrian',
        era: 'Paleozoic',
        years: '505 million years ago',
        diet: 'Filter feeder',
        length: '4 - 5 cm',
        weight: 'Unknown',
        location: 'Canada (Burgess Shale)',
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Pikaia_BW.jpg',
        imageCaption: 'Reconstruction of Pikaia',
        description: `Pikaia is one of the oldest known chordates, the group that includes all vertebrates including humans. This small, fish-like creature from the Burgess Shale may represent an early stage in our own evolutionary lineage.

Pikaia had a primitive notochord, the flexible rod that would eventually evolve into the backbone in later vertebrates. It swam by undulating its body in a characteristic side-to-side motion.

Despite being a chordate, Pikaia was quite primitive. It had no eyes, no fins, and no obvious head structures. It likely fed by filtering small particles from the water.

The discovery of Pikaia helped establish that chordates were present during the Cambrian explosion, the rapid diversification of animal life that occurred over 500 million years ago.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Unknown',
            order: 'Unknown',
            family: 'Pikaiidae',
            genus: 'Pikaia',
            species: 'P. gracilens'
        }
    },
    {
        id: 'arandaspis',
        name: 'Arandaspis',
        scientificName: 'Arandaspis prionotolepis',
        commonName: 'Arandaspis',
        period: 'ordovician',
        era: 'Paleozoic',
        years: '470 - 465 million years ago',
        diet: 'Detritivore',
        length: '14 cm',
        weight: 'Unknown',
        location: 'Australia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Arandaspis_BW.jpg',
        imageCaption: 'Reconstruction of Arandaspis',
        description: `Arandaspis is one of the oldest known vertebrates with a proper fossil record. This primitive jawless fish lived in the shallow seas of what is now Australia during the Ordovician period.

The head and front of the body were covered in bony plates that protected the animal from predators. It had no jaws, instead having a simple mouth opening for sucking up food from the seafloor.

Arandaspis represents an early stage in vertebrate evolution, before the development of jaws, paired fins, or a bony skeleton. Despite these limitations, jawless fish were successful for millions of years.

The discovery of Arandaspis in Australia's Northern Territory demonstrated that early vertebrates were more widespread than previously thought, having originated before the continents reached their current positions.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Arandaspida',
            order: 'Arandaspidiformes',
            family: 'Arandaspididae',
            genus: 'Arandaspis',
            species: 'A. prionotolepis'
        }
    },
    {
        id: 'birkenia',
        name: 'Birkenia',
        scientificName: 'Birkenia elegans',
        commonName: 'Birkenia',
        period: 'silurian',
        era: 'Paleozoic',
        years: '428 - 419 million years ago',
        diet: 'Filter feeder',
        length: '10 cm',
        weight: 'Unknown',
        location: 'Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Birkenia_BW.jpg',
        imageCaption: 'Reconstruction of Birkenia',
        description: `Birkenia was a small jawless fish that lived during the Silurian period. It belonged to a group called anaspids, which were among the first fish to develop a streamlined body shape.

Unlike earlier jawless fish with heavy armor, Birkenia had a flexible body covered in small scales, allowing for more efficient swimming. It had a series of gill openings along its side.

Birkenia probably fed by filtering small particles from the water, similar to modern lampreys. It lived in freshwater and coastal marine environments.

The evolution of streamlined bodies in fish like Birkenia was an important step that would eventually lead to the fast-swimming fish that dominate the world's oceans today.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Anaspida',
            order: 'Birkeniiformes',
            family: 'Birkeniidae',
            genus: 'Birkenia',
            species: 'B. elegans'
        }
    },
    {
        id: 'eusthenopteron',
        name: 'Eusthenopteron',
        scientificName: 'Eusthenopteron foordi',
        commonName: 'Eusthenopteron',
        period: 'devonian',
        era: 'Paleozoic',
        years: '385 million years ago',
        diet: 'Carnivore',
        length: '1.8 meters',
        weight: 'Unknown',
        location: 'Canada',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Eusthenopteron_BW.jpg',
        imageCaption: 'Reconstruction of Eusthenopteron',
        description: `Eusthenopteron was a lobe-finned fish that displayed many features transitional between fish and tetrapods. For decades, it was considered the classic example of a fish evolving toward land-dwelling forms.

The fins of Eusthenopteron contained bones that correspond to the upper arm, forearm, and wrist bones of tetrapods. These strong, muscular fins could prop the animal up on the bottom or push through dense vegetation.

Eusthenopteron breathed through gills but may also have been able to breathe air. It lived in shallow, vegetation-rich waters where the ability to navigate obstacles would have been advantageous.

While Eusthenopteron itself did not walk on land, studying its anatomy has been crucial for understanding how fish eventually gave rise to all land vertebrates, including humans.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Sarcopterygii',
            order: 'Tristichopterida',
            family: 'Tristichopteridae',
            genus: 'Eusthenopteron',
            species: 'E. foordi'
        }
    },
    {
        id: 'edaphosaurus',
        name: 'Edaphosaurus',
        scientificName: 'Edaphosaurus pogonias',
        commonName: 'Edaphosaurus',
        period: 'carboniferous',
        era: 'Paleozoic',
        years: '310 - 280 million years ago',
        diet: 'Herbivore',
        length: '3.5 meters',
        weight: '300 kg',
        location: 'North America, Europe',
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Edaphosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Edaphosaurus',
        description: `Edaphosaurus was a sail-backed herbivore that lived before and alongside Dimetrodon. Although they look similar, Edaphosaurus was an herbivore while Dimetrodon was a carnivore.

The sail of Edaphosaurus was supported by vertebral spines that had distinctive crossbars, making it easy to distinguish from Dimetrodon. The sail likely served for thermoregulation and display.

Edaphosaurus was one of the first large herbivorous vertebrates, feeding on plants with its peg-like teeth. It played an important ecological role as a primary consumer in early terrestrial ecosystems.

As a synapsid, Edaphosaurus was more closely related to mammals than to reptiles. It represents an early branch of our evolutionary tree, long before true mammals evolved.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            clade: 'Synapsida',
            order: 'Edaphosauridae',
            family: 'Edaphosauridae',
            genus: 'Edaphosaurus',
            species: 'E. pogonias'
        }
    },
    {
        id: 'helicoprion',
        name: 'Helicoprion',
        scientificName: 'Helicoprion davisii',
        commonName: 'Buzzsaw Shark',
        period: 'permian',
        era: 'Paleozoic',
        years: '290 - 250 million years ago',
        diet: 'Carnivore',
        length: '4 - 7 meters',
        weight: 'Unknown',
        location: 'Worldwide',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Helicoprion_BW.jpg',
        imageCaption: 'Reconstruction of Helicoprion',
        description: `Helicoprion possessed one of the strangest tooth arrangements ever evolved: a spiral whorl of teeth resembling a circular saw. This bizarre structure puzzled scientists for over a century.

The tooth whorl grew continuously throughout the animal's life, with old teeth being pushed into a coiled pattern as new teeth formed. For decades, scientists could not determine where on the body this whorl was located.

Modern CT scans of fossils have finally revealed that the tooth whorl was located in the lower jaw, curving downward and backward into the throat. It likely functioned to process soft-bodied prey like squid.

Helicoprion was not a true shark but a related cartilaginous fish called a eugeneodontid. It survived the Permian-Triassic extinction that killed most marine life.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Chondrichthyes',
            order: 'Eugeneodontida',
            family: 'Helicoprionidae',
            genus: 'Helicoprion',
            species: 'H. davisii'
        }
    },
    {
        id: 'placodus',
        name: 'Placodus',
        scientificName: 'Placodus gigas',
        commonName: 'Placodus',
        period: 'triassic',
        era: 'Mesozoic',
        years: '240 million years ago',
        diet: 'Molluscivore',
        length: '2 meters',
        weight: '200 kg',
        location: 'Europe, Middle East',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Placodus_BW.jpg',
        imageCaption: 'Reconstruction of Placodus',
        description: `Placodus was a marine reptile that specialized in eating shellfish. Its name means "flat tooth," referring to the large, flat teeth in its palate used for crushing shells.

The front teeth of Placodus were forward-pointing and used for prying shellfish off rocks. The prey was then moved to the back of the mouth where powerful crushing teeth broke open the shells.

Placodus had a stocky body and may have spent time both in the water and on shore, similar to modern marine iguanas. Some relatives evolved turtle-like shells for protection.

The placodonts, including Placodus, were part of a larger group called sauropterygians that also included plesiosaurs. They represent an early experiment in marine reptile evolution.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Placodontia',
            family: 'Placodontidae',
            genus: 'Placodus',
            species: 'P. gigas'
        }
    },
    {
        id: 'dimorphodon',
        name: 'Dimorphodon',
        scientificName: 'Dimorphodon macronyx',
        commonName: 'Dimorphodon',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '195 - 190 million years ago',
        diet: 'Carnivore',
        length: '1 meter',
        weight: '1 - 2 kg',
        location: 'England',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Dimorphodon_BW.jpg',
        imageCaption: 'Reconstruction of Dimorphodon',
        description: `Dimorphodon was an early pterosaur with a peculiarly large head relative to its body. Its skull was about 22 cm long despite the animal's modest overall size.

The name "Dimorphodon" means "two-form tooth," referring to its unusual dentition. It had large fangs at the front of its jaws and smaller teeth behind, an unusual arrangement for pterosaurs.

Mary Anning discovered the first Dimorphodon specimen in 1828 on the Jurassic coast of England. Like many of her discoveries, it revealed the diversity of prehistoric flying reptiles.

Recent research suggests Dimorphodon may have been more adapted for walking and running than flying, possibly hunting small prey on the ground like a modern roadrunner.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Pterosauria',
            family: 'Dimorphodontidae',
            genus: 'Dimorphodon',
            species: 'D. macronyx'
        }
    },
    {
        id: 'apatosaurus',
        name: 'Apatosaurus',
        scientificName: 'Apatosaurus louisae',
        commonName: 'Apatosaurus',
        period: 'jurassic',
        era: 'Mesozoic',
        years: '152 - 151 million years ago',
        diet: 'Herbivore',
        length: '21 - 23 meters',
        weight: '16,000 - 22,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Apatosaurus_louisae_by_durbed.jpg',
        imageCaption: 'Reconstruction of Apatosaurus',
        description: `Apatosaurus, once known as Brontosaurus, was a massive sauropod dinosaur from the Late Jurassic. The confusion between the two names lasted for over a century before Brontosaurus was recently recognized as a distinct genus.

With its long neck and tail, Apatosaurus was built for reaching vegetation over a wide area without moving its massive body. Its tail may have been used as a whip for defense against predators.

Apatosaurus had surprisingly slender legs relative to its size, but the bones were strengthened by internal struts. Despite weighing up to 22 tonnes, it could likely walk at a reasonable pace.

The "bone wars" between rival paleontologists Marsh and Cope in the 1800s led to hasty naming of dinosaurs, creating the Apatosaurus/Brontosaurus confusion that persisted until modern analysis.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Saurischia',
            family: 'Diplodocidae',
            genus: 'Apatosaurus',
            species: 'A. louisae'
        }
    },
    {
        id: 'styracosaurus',
        name: 'Styracosaurus',
        scientificName: 'Styracosaurus albertensis',
        commonName: 'Styracosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '75 million years ago',
        diet: 'Herbivore',
        length: '5.5 meters',
        weight: '3,000 kg',
        location: 'Canada',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Styracosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Styracosaurus',
        description: `Styracosaurus was a ceratopsian dinosaur with one of the most impressive displays of horns. It had a large nose horn and six long spikes projecting from its neck frill.

The elaborate frill spikes were probably used for display and species recognition rather than defense. They may have played a role in attracting mates, similar to the antlers of modern deer.

Styracosaurus lived in large herds, as evidenced by bone beds containing many individuals of different ages. Herd living would have provided protection against predators like tyrannosaurs.

The name "Styracosaurus" means "spiked lizard," an appropriate name for this elaborately ornamented dinosaur. It was related to Triceratops but lived several million years earlier.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Ceratopsidae',
            genus: 'Styracosaurus',
            species: 'S. albertensis'
        }
    },
    {
        id: 'edmontosaurus',
        name: 'Edmontosaurus',
        scientificName: 'Edmontosaurus regalis',
        commonName: 'Edmontosaurus',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '73 - 66 million years ago',
        diet: 'Herbivore',
        length: '12 meters',
        weight: '4,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Edmontosaurus_BW.jpg',
        imageCaption: 'Reconstruction of Edmontosaurus',
        description: `Edmontosaurus was one of the largest hadrosaurs, the duck-billed dinosaurs that were among the most common herbivores at the end of the Cretaceous period.

Unlike many hadrosaurs with elaborate crests, Edmontosaurus had a relatively flat head. However, some specimens show evidence of a fleshy crest similar to a rooster's comb.

Edmontosaurus fossils have been found with preserved skin impressions and even mummified specimens, providing exceptional detail about their appearance. They had pebbly skin without feathers.

Living alongside T. rex, Edmontosaurus was likely common prey for the great predator. Bite marks on Edmontosaurus bones, some healed, provide evidence of these predator-prey interactions.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Ornithischia',
            family: 'Hadrosauridae',
            genus: 'Edmontosaurus',
            species: 'E. regalis'
        }
    },
    {
        id: 'dodo',
        name: 'Dodo',
        scientificName: 'Raphus cucullatus',
        commonName: 'Dodo',
        period: 'quaternary',
        era: 'Cenozoic',
        years: 'Until 1681 CE',
        diet: 'Herbivore',
        length: '1 meter',
        weight: '10 - 18 kg',
        location: 'Mauritius',
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Dodo_reconstruction.jpg',
        imageCaption: 'Reconstruction of Dodo',
        description: `The Dodo was a flightless bird that lived on the island of Mauritius in the Indian Ocean. It became extinct within about a century of human contact, making it an icon of human-caused extinction.

Evolving in isolation without mammalian predators, Dodos lost the ability to fly and had no fear of humans. This made them extremely vulnerable when sailors arrived in 1598.

Dodos were related to pigeons, with their closest living relative being the Nicobar pigeon. Despite popular depictions showing them as fat and clumsy, they were probably well-adapted to their island environment.

The combination of hunting, habitat destruction, and introduced species like rats and pigs drove the Dodo to extinction by 1681. Only a few specimens survive in museums, and much of what we know comes from historical accounts.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Aves',
            order: 'Columbiformes',
            family: 'Raphidae',
            genus: 'Raphus',
            species: 'R. cucullatus'
        }
    },
    {
        id: 'thylacosmilus',
        name: 'Thylacosmilus',
        scientificName: 'Thylacosmilus atrox',
        commonName: 'Marsupial Saber-tooth',
        period: 'neogene',
        era: 'Cenozoic',
        years: '9 - 3 million years ago',
        diet: 'Carnivore',
        length: '1.2 meters',
        weight: '100 - 150 kg',
        location: 'South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Thylacosmilus_BW.jpg',
        imageCaption: 'Reconstruction of Thylacosmilus',
        description: `Thylacosmilus was a saber-toothed marsupial from South America, representing a remarkable example of convergent evolution with the saber-toothed cats that would later replace it.

Unlike saber-toothed cats whose canines stopped growing, the sabers of Thylacosmilus grew continuously throughout life. They were protected by large flanges on the lower jaw when the mouth was closed.

Thylacosmilus filled the large predator niche in South America while the continent was isolated from other landmasses. It was the only large predatory mammal in its ecosystem.

When North and South America connected about 3 million years ago, placental carnivores from the north outcompeted Thylacosmilus and other South American predators, leading to their extinction.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Sparassodonta',
            family: 'Thylacosmilidae',
            genus: 'Thylacosmilus',
            species: 'T. atrox'
        }
    },
    {
        id: 'uintatherium',
        name: 'Uintatherium',
        scientificName: 'Uintatherium anceps',
        commonName: 'Uintatherium',
        period: 'paleogene',
        era: 'Cenozoic',
        years: '46 - 37 million years ago',
        diet: 'Herbivore',
        length: '4 meters',
        weight: '2,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Uintatherium_BW.jpg',
        imageCaption: 'Reconstruction of Uintatherium',
        description: `Uintatherium was one of the strangest-looking mammals ever to exist, with six bony horns on its head and large tusks protruding from its upper jaw. It looked like something from a fever dream.

Despite its formidable appearance, Uintatherium was an herbivore. The tusks were likely used for display and competition between males. The horns were covered in skin, not horn material.

Uintatherium was the largest land mammal of its time, living in the Eocene epoch not long after the dinosaurs went extinct. It represents one of many unusual mammal groups that evolved during this experimental period.

The uintatheres left no descendants. Their unique body plan was an evolutionary dead end, though they were successful for several million years before being replaced by more modern herbivores.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Dinocerata',
            family: 'Uintatheriidae',
            genus: 'Uintatherium',
            species: 'U. anceps'
        }
    },
    {
        id: 'mastodont',
        name: 'American Mastodon',
        scientificName: 'Mammut americanum',
        commonName: 'Mastodon',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '3.7 million - 10,000 years ago',
        diet: 'Herbivore',
        length: '2.3 - 2.8 meters (shoulder height)',
        weight: '4,500 - 11,000 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Mammut_americanum.jpg',
        imageCaption: 'Mastodon skeleton',
        description: `The American Mastodon was a proboscidean that roamed North America during the Pleistocene. Though often confused with mammoths, mastodons were a distinct group with different teeth and ecology.

Mastodons had cone-shaped teeth adapted for browsing on leaves and twigs, unlike the flat, ridged teeth of mammoths designed for grazing grass. They preferred forested environments.

Mastodons were slightly smaller than mammoths but still impressive, standing about 2.5 meters at the shoulder. Males had large curved tusks used for display and competition.

Mastodons went extinct around 10,000 years ago. The cause is debated, but likely involved a combination of climate change altering their forest habitat and hunting pressure from Paleoindian peoples.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Proboscidea',
            family: 'Mammutidae',
            genus: 'Mammut',
            species: 'M. americanum'
        }
    },
    {
        id: 'elasmotherium',
        name: 'Elasmotherium',
        scientificName: 'Elasmotherium sibiricum',
        commonName: 'Siberian Unicorn',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '2.6 million - 29,000 years ago',
        diet: 'Herbivore',
        length: '4.5 - 5 meters',
        weight: '3,500 - 4,500 kg',
        location: 'Russia, Kazakhstan, Central Asia',
        image: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Elasmotherium_sibiricum.jpg',
        imageCaption: 'Reconstruction of Elasmotherium',
        description: `Elasmotherium was a giant rhinoceros that may have inspired legends of unicorns. It had a massive horn on its forehead that could have reached over 1 meter in length.

Unlike modern rhinos, Elasmotherium had long legs and a body built for running. It lived on the grasslands of Central Asia, where it likely grazed on tough steppe grasses.

Recent fossils show Elasmotherium survived until at least 29,000 years ago, meaning it coexisted with modern humans and Neanderthals. Its impressive appearance may have been preserved in human memory and folklore.

The exact appearance of Elasmotherium's horn is unknown, as horn is made of kerite and doesn't fossilize. The large dome of bone on its skull indicates a very large horn was attached.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Perissodactyla',
            family: 'Rhinocerotidae',
            genus: 'Elasmotherium',
            species: 'E. sibiricum'
        }
    },
    {
        id: 'doedicurus',
        name: 'Doedicurus',
        scientificName: 'Doedicurus clavicaudatus',
        commonName: 'Doedicurus',
        period: 'quaternary',
        era: 'Cenozoic',
        years: '2 million - 11,000 years ago',
        diet: 'Herbivore',
        length: '4 meters',
        weight: '1,400 - 2,370 kg',
        location: 'South America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Doedicurus_BW.jpg',
        imageCaption: 'Reconstruction of Doedicurus',
        description: `Doedicurus was one of the largest glyptodonts, armored mammals related to armadillos. Its most distinctive feature was its spiked tail club, which could deliver powerful blows.

The domed shell of Doedicurus was made of over 1,000 fused bony plates called osteoderms, similar to but much larger than modern armadillo shells. Unlike Glyptodon, Doedicurus had a flexible tail sheath.

The tail club of Doedicurus could be swung with enough force to shatter bone. It was likely used for defense against predators and combat between males for territory or mates.

Doedicurus went extinct around 11,000 years ago, coinciding with human arrival in South America. Early humans may have used their shells as shelters.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Mammalia',
            order: 'Cingulata',
            family: 'Chlamyphoridae',
            genus: 'Doedicurus',
            species: 'D. clavicaudatus'
        }
    },
    {
        id: 'archelon',
        name: 'Archelon',
        scientificName: 'Archelon ischyros',
        commonName: 'Archelon',
        period: 'cretaceous',
        era: 'Mesozoic',
        years: '75 - 65 million years ago',
        diet: 'Omnivore',
        length: '4 meters',
        weight: '2,200 kg',
        location: 'North America',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Archelon_BW.jpg',
        imageCaption: 'Reconstruction of Archelon',
        description: `Archelon was the largest sea turtle ever known, with specimens measuring over 4 meters from head to tail. It lived in the Western Interior Seaway that covered central North America during the Late Cretaceous.

Unlike modern sea turtles with hard shells, Archelon had a leathery shell supported by a framework of struts, similar to today's leatherback turtle. This made it lighter and more maneuverable.

Archelon had a powerful hooked beak that could crush shellfish and jellyfish. It may have also eaten plants and scavenged on carcasses. Like modern sea turtles, females probably came ashore to lay eggs.

The largest known Archelon specimen was found in South Dakota and is now displayed at the Vienna Natural History Museum. At 4.6 meters long, it remains one of the most impressive marine reptile fossils ever found.`,
        classification: {
            kingdom: 'Animalia',
            phylum: 'Chordata',
            class: 'Reptilia',
            order: 'Testudines',
            family: 'Protostegidae',
            genus: 'Archelon',
            species: 'A. ischyros'
        }
    }
];

// Helper function to get creature by ID
function getCreatureById(id) {
    return CREATURES.find(c => c.id === id);
}

// Helper function to get creatures by period
function getCreaturesByPeriod(periodId) {
    return CREATURES.filter(c => c.period === periodId).sort((a, b) =>
        a.name.localeCompare(b.name)
    );
}

// Helper function to get creatures by era
function getCreaturesByEra(era) {
    return CREATURES.filter(c => c.era === era).sort((a, b) =>
        a.name.localeCompare(b.name)
    );
}

// Get all creatures alphabetically
function getAllCreatures() {
    return [...CREATURES].sort((a, b) => a.name.localeCompare(b.name));
}

// Search creatures by name
function searchCreatures(query) {
    const lowerQuery = query.toLowerCase();
    return CREATURES.filter(c =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.scientificName.toLowerCase().includes(lowerQuery) ||
        c.commonName.toLowerCase().includes(lowerQuery)
    ).sort((a, b) => a.name.localeCompare(b.name));
}

// Get creature count for a period
function getCreatureCountByPeriod(periodId) {
    return CREATURES.filter(c => c.period === periodId).length;
}
