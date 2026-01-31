function getGrade(mark) {
    if (mark >= 75) return { grade: 'D1', points: 1 };
    if (mark >= 70) return { grade: 'D2', points: 2 };
    if (mark >= 65) return { grade: 'C3', points: 3 };
    if (mark >= 60) return { grade: 'C4', points: 4 };
    if (mark >= 55) return { grade: 'C5', points: 5 };
    if (mark >= 50) return { grade: 'C6', points: 6 };
    if (mark >= 45) return { grade: 'P7', points: 7 };
    if (mark >= 40) return { grade: 'P8', points: 8 };
    return { grade: 'F9', points: 9 };
}

function determineDivision(aggregate, grades) {
    // Basic logic for PLE Divisions
    // Div 1: 4 - 12 (All subjects passed with at least P8, but Div 1 usually requires no F9)
    // Div 2: 13 - 24
    // Div 3: 25 - 28
    // Div 4: 29 - 34
    // Div U: 35 - 36 or failed core subjects
    
    // Check if any subject is F9
    const hasFail = grades.some(g => g.grade === 'F9');
    
    if (aggregate <= 12 && !hasFail) return { name: 'Division 1', class: 'div-1' };
    if (aggregate <= 24 && !hasFail) return { name: 'Division 2', class: 'div-2' };
    if (aggregate <= 28) return { name: 'Division 3', class: 'div-3' };
    if (aggregate <= 34) return { name: 'Division 4', class: 'div-4' };
    return { name: 'Ungraded (U)', class: 'div-u' };
}

function calculateResults() {
    const subjects = ['english', 'mathematics', 'science', 'sst'];
    const marks = {};
    const grades = [];
    let aggregate = 0;
    let isValid = true;

    subjects.forEach(sub => {
        const val = document.getElementById(sub).value;
        if (val === '' || val < 0 || val > 100) {
            isValid = false;
            document.getElementById(sub).style.borderColor = 'red';
        } else {
            document.getElementById(sub).style.borderColor = '#eee';
            const m = parseInt(val);
            const g = getGrade(m);
            marks[sub] = g;
            grades.push(g);
            aggregate += g.points;
        }
    });

    if (!isValid) {
        alert('Please enter valid marks (0-100) for all subjects.');
        return;
    }

    // Display results
    document.getElementById('res-english').innerText = `${marks.english.grade} (${marks.english.points})`;
    document.getElementById('res-math').innerText = `${marks.mathematics.grade} (${marks.mathematics.points})`;
    document.getElementById('res-science').innerText = `${marks.science.grade} (${marks.science.points})`;
    document.getElementById('res-sst').innerText = `${marks.sst.grade} (${marks.sst.points})`;
    document.getElementById('res-aggregate').innerText = aggregate;

    const div = determineDivision(aggregate, grades);
    const divElem = document.getElementById('res-division');
    divElem.innerText = div.name;
    divElem.className = `division-badge ${div.class}`;

    document.getElementById('results').style.display = 'block';
}
