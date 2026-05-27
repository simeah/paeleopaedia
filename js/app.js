// Paleopaedia - Main Application JavaScript

// ==================== URL PARAMETER HELPERS ====================

function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// ==================== MAIN PAGE FUNCTIONS ====================

function updateCreatureCounts() {
    const periods = ['cambrian', 'ordovician', 'silurian', 'devonian', 'carboniferous',
                     'permian', 'triassic', 'jurassic', 'cretaceous', 'paleogene',
                     'neogene', 'quaternary'];

    periods.forEach(periodId => {
        const count = getCreatureCountByPeriod(periodId);
        const countElement = document.getElementById(`count-${periodId}`);
        if (countElement && count > 0) {
            countElement.textContent = count;
        }
    });
}

function handleSearch(event) {
    if (event.key === 'Enter') {
        const query = document.getElementById('searchInput').value.trim();
        if (query) {
            window.location.href = `period.html?search=${encodeURIComponent(query)}`;
        }
    }
}

// ==================== PERIOD PAGE FUNCTIONS ====================

function loadPeriodPage() {
    const periodId = getUrlParam('id');
    const searchQuery = getUrlParam('search');

    if (searchQuery) {
        loadSearchResults(searchQuery);
        return;
    }

    if (!periodId) {
        window.location.href = 'index.html';
        return;
    }

    const period = getPeriodById(periodId);
    if (!period) {
        document.getElementById('periodTitle').textContent = 'Period Not Found';
        document.getElementById('creaturesGrid').innerHTML = '';
        document.getElementById('noResults').style.display = 'block';
        return;
    }

    // Update page title
    document.title = `${period.name} Period - Paleopaedia`;

    // Update header
    document.getElementById('breadcrumb-period').textContent = period.name;
    document.getElementById('periodTitle').textContent = `${period.name} Period`;
    document.getElementById('periodYears').textContent = period.yearsDisplay;
    document.getElementById('periodDescription').textContent = period.description;

    // Set header background color based on period
    const header = document.getElementById('periodHeader');
    header.style.background = `linear-gradient(135deg, ${period.color}33, ${period.color}11)`;

    // Load creatures
    const creatures = getCreaturesByPeriod(periodId);
    renderCreatureGrid(creatures);
}

function loadSearchResults(query) {
    document.getElementById('breadcrumb-period').textContent = `Search: "${query}"`;
    document.getElementById('periodTitle').textContent = `Search Results`;
    document.getElementById('periodYears').textContent = `Showing results for "${query}"`;
    document.getElementById('periodDescription').textContent = '';
    document.title = `Search: ${query} - Paleopaedia`;

    const creatures = searchCreatures(query);
    renderCreatureGrid(creatures);
}

function renderCreatureGrid(creatures) {
    const grid = document.getElementById('creaturesGrid');
    const noResults = document.getElementById('noResults');

    if (creatures.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    grid.innerHTML = creatures.map(creature => `
        <a href="creature.html?id=${creature.id}" class="creature-card">
            <img src="${creature.image}"
                 alt="${creature.name}"
                 class="creature-card-image"
                 onerror="this.src='https://via.placeholder.com/400x200/d4c4a8/5c4a3d?text=${encodeURIComponent(creature.name)}'">
            <div class="creature-card-content">
                <h3 class="creature-card-name">${creature.name}</h3>
                <p class="creature-card-scientific">${creature.scientificName}</p>
                <div class="creature-card-meta">
                    <span>${creature.diet}</span>
                    <span>${creature.length}</span>
                </div>
            </div>
        </a>
    `).join('');
}

// ==================== CREATURE PAGE FUNCTIONS ====================

function loadCreaturePage() {
    const creatureId = getUrlParam('id');

    if (!creatureId) {
        window.location.href = 'index.html';
        return;
    }

    const creature = getCreatureById(creatureId);
    if (!creature) {
        document.getElementById('creatureTitle').textContent = 'Creature Not Found';
        return;
    }

    const period = getPeriodById(creature.period);

    // Update page title
    document.title = `${creature.name} - Paleopaedia`;

    // Update breadcrumb
    document.getElementById('breadcrumb-period-link').textContent = period ? period.name : creature.period;
    document.getElementById('breadcrumb-period-link').href = `period.html?id=${creature.period}`;
    document.getElementById('breadcrumb-creature').textContent = creature.name;

    // Update main content
    document.getElementById('creatureTitle').textContent = creature.name;

    // Create intro paragraph (first sentence bolded with name)
    const descParagraphs = creature.description.split('\n\n');
    document.getElementById('creatureIntro').innerHTML = `<strong>${creature.name}</strong> ${descParagraphs[0].substring(creature.name.length + 1)}`;

    // Rest of description
    const descriptionDiv = document.getElementById('creatureDescription');
    descriptionDiv.innerHTML = descParagraphs.slice(1).map(p => `<p>${p}</p>`).join('');

    // Update infobox
    document.getElementById('infoboxTitle').textContent = creature.name;
    document.getElementById('infoboxImage').src = creature.image;
    document.getElementById('infoboxImage').alt = creature.name;
    document.getElementById('infoboxImage').onerror = function() {
        this.src = `https://via.placeholder.com/300x200/d4c4a8/5c4a3d?text=${encodeURIComponent(creature.name)}`;
    };
    document.getElementById('infoboxCaption').textContent = creature.imageCaption || '';

    // Update info table
    document.getElementById('infoScientific').innerHTML = `<em>${creature.scientificName}</em>`;
    document.getElementById('infoPeriod').textContent = period ? period.name : creature.period;
    document.getElementById('infoEra').textContent = creature.era;
    document.getElementById('infoYears').textContent = creature.years;
    document.getElementById('infoDiet').textContent = creature.diet;
    document.getElementById('infoLength').textContent = creature.length;
    document.getElementById('infoWeight').textContent = creature.weight;
    document.getElementById('infoLocation').textContent = creature.location;

    // Update classification table
    const classificationBody = document.getElementById('classificationBody');
    const classification = creature.classification;
    let classificationHTML = '';

    const classificationOrder = ['kingdom', 'phylum', 'class', 'clade', 'order', 'family', 'genus', 'species'];

    classificationOrder.forEach(rank => {
        if (classification[rank]) {
            const displayRank = rank.charAt(0).toUpperCase() + rank.slice(1);
            const value = rank === 'species' || rank === 'genus' ?
                `<em>${classification[rank]}</em>` : classification[rank];
            classificationHTML += `
                <tr>
                    <th>${displayRank}</th>
                    <td>${value}</td>
                </tr>
            `;
        }
    });

    // Add any extra classification fields
    Object.keys(classification).forEach(key => {
        if (!classificationOrder.includes(key)) {
            const displayKey = key.charAt(0).toUpperCase() + key.slice(1);
            classificationHTML += `
                <tr>
                    <th>${displayKey}</th>
                    <td>${classification[key]}</td>
                </tr>
            `;
        }
    });

    classificationBody.innerHTML = classificationHTML;
}

// ==================== UTILITY FUNCTIONS ====================

// Format numbers with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
