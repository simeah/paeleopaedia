// Geological Periods Data for Paleopaedia

const GEOLOGICAL_PERIODS = [
    {
        id: 'cambrian',
        name: 'Cambrian',
        era: 'Paleozoic',
        yearsStart: 538,
        yearsEnd: 485,
        yearsDisplay: '538 - 485 million years ago',
        description: 'The Cambrian explosion saw the rapid diversification of complex life, with the first appearance of most major animal phyla. Trilobites dominated the seas alongside bizarre creatures like Anomalocaris.',
        color: '#7fa056'
    },
    {
        id: 'ordovician',
        name: 'Ordovician',
        era: 'Paleozoic',
        yearsStart: 485,
        yearsEnd: 443,
        yearsDisplay: '485 - 443 million years ago',
        description: 'Marine life flourished with diverse invertebrates. The first primitive plants appeared on land. The period ended with a major extinction event.',
        color: '#009270'
    },
    {
        id: 'silurian',
        name: 'Silurian',
        era: 'Paleozoic',
        yearsStart: 443,
        yearsEnd: 419,
        yearsDisplay: '443 - 419 million years ago',
        description: 'Life recovered from the Ordovician extinction. The first vascular plants and jawed fish appeared. Coral reefs became common.',
        color: '#b3e1b6'
    },
    {
        id: 'devonian',
        name: 'Devonian',
        era: 'Paleozoic',
        yearsStart: 419,
        yearsEnd: 359,
        yearsDisplay: '419 - 359 million years ago',
        description: 'Known as the "Age of Fishes," the Devonian saw the rise of armored fish like Dunkleosteus and the first tetrapods like Tiktaalik that ventured onto land.',
        color: '#cb8c37'
    },
    {
        id: 'carboniferous',
        name: 'Carboniferous',
        era: 'Paleozoic',
        yearsStart: 359,
        yearsEnd: 299,
        yearsDisplay: '359 - 299 million years ago',
        description: 'Vast swampy forests covered the land, later forming coal deposits. Giant insects like Arthropleura thrived in the oxygen-rich atmosphere. The first reptiles appeared.',
        color: '#67a599'
    },
    {
        id: 'permian',
        name: 'Permian',
        era: 'Paleozoic',
        yearsStart: 299,
        yearsEnd: 252,
        yearsDisplay: '299 - 252 million years ago',
        description: 'Synapsids like Dimetrodon dominated. The supercontinent Pangaea formed. The period ended with the largest mass extinction in Earth\'s history, wiping out 90% of species.',
        color: '#f04028'
    },
    {
        id: 'triassic',
        name: 'Triassic',
        era: 'Mesozoic',
        yearsStart: 252,
        yearsEnd: 201,
        yearsDisplay: '252 - 201 million years ago',
        description: 'Life recovered from the Permian extinction. The first dinosaurs, mammals, and pterosaurs appeared. Pangaea began to break apart.',
        color: '#812b92'
    },
    {
        id: 'jurassic',
        name: 'Jurassic',
        era: 'Mesozoic',
        yearsStart: 201,
        yearsEnd: 145,
        yearsDisplay: '201 - 145 million years ago',
        description: 'The golden age of dinosaurs. Giant sauropods like Brachiosaurus and Diplodocus roamed, while Allosaurus hunted. The first birds evolved from small theropods.',
        color: '#34b2c9'
    },
    {
        id: 'cretaceous',
        name: 'Cretaceous',
        era: 'Mesozoic',
        yearsStart: 145,
        yearsEnd: 66,
        yearsDisplay: '145 - 66 million years ago',
        description: 'Dinosaurs reached peak diversity with T. rex, Triceratops, and Velociraptor. Flowering plants spread. The period ended with the asteroid impact that caused the mass extinction.',
        color: '#7fc64e'
    },
    {
        id: 'paleogene',
        name: 'Paleogene',
        era: 'Cenozoic',
        yearsStart: 66,
        yearsEnd: 23,
        yearsDisplay: '66 - 23 million years ago',
        description: 'Mammals diversified rapidly after the dinosaurs\' extinction. Giant flightless terror birds became apex predators. Early primates and whales appeared.',
        color: '#fd9a52'
    },
    {
        id: 'neogene',
        name: 'Neogene',
        era: 'Cenozoic',
        yearsStart: 23,
        yearsEnd: 2.6,
        yearsDisplay: '23 - 2.6 million years ago',
        description: 'Grasslands expanded, and grazing mammals thrived. Megalodon ruled the oceans. Early human ancestors appeared in Africa.',
        color: '#ffe619'
    },
    {
        id: 'quaternary',
        name: 'Quaternary',
        era: 'Cenozoic',
        yearsStart: 2.6,
        yearsEnd: 0,
        yearsDisplay: '2.6 million years ago - Present',
        description: 'The age of ice ages and megafauna. Woolly mammoths, saber-toothed cats, and giant sloths roamed. Modern humans evolved and spread across the globe.',
        color: '#f9f97f'
    }
];

// Group periods by era for display
const ERAS = {
    'Paleozoic': {
        name: 'Paleozoic Era',
        description: 'Ancient Life (538-252 mya)',
        periods: ['cambrian', 'ordovician', 'silurian', 'devonian', 'carboniferous', 'permian']
    },
    'Mesozoic': {
        name: 'Mesozoic Era',
        description: 'Age of Reptiles (252-66 mya)',
        periods: ['triassic', 'jurassic', 'cretaceous']
    },
    'Cenozoic': {
        name: 'Cenozoic Era',
        description: 'Age of Mammals (66 mya - Present)',
        periods: ['paleogene', 'neogene', 'quaternary']
    }
};

// Helper function to get period by ID
function getPeriodById(id) {
    return GEOLOGICAL_PERIODS.find(p => p.id === id);
}

// Helper function to get all periods in an era
function getPeriodsByEra(era) {
    return GEOLOGICAL_PERIODS.filter(p => p.era === era);
}
