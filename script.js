// قائمة بأسماء الملفات التي رفعتها
const jsonFiles = [
    'ar group A.json', 'ar group B.json', 'ar group C.json', 
    'ar group D.json', 'ar group E.json', 'ar group F.json', 
    'ar group G.json', 'ar group H.json', 'ar group i.json'
];

let allTravelData = [];

// دالة لجلب البيانات من كافة الملفات
async function loadAllData() {
    try {
        const fetchPromises = jsonFiles.map(file => fetch(file).then(res => res.json()));
        const results = await Promise.all(fetchPromises);
        
        // دمج كافة المصفوفات في مصفوفة واحدة
        allTravelData = results.flat();
        document.getElementById('loader').style.display = 'none';
        displayData(allTravelData);
    } catch (error) {
        console.error("خطأ في تحميل الملفات:", error);
        document.getElementById('loader').innerText = "فشل في تحميل البيانات. تأكد من وجود الملفات في نفس المجلد.";
    }
}

// دالة لعرض البيانات في الصفحة
function displayData(data) {
    const grid = document.getElementById('travel-grid');
    grid.innerHTML = '';

    data.forEach(country => {
        country.Cities.forEach(city => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <span class="badge">${country.Country_Name}</span>
                <h2>${city.City_Name}</h2>
                <p><strong>🏛️ معالم:</strong> ${city.Historical_Landmarks || 'غير متوفر'}</p>
                <p><strong>🛶 أنشطة:</strong> ${city.Tourist_Activities || city.Tourist_Activities === "" ? 'استكشاف المدينة' : city.Tourist_Activities}</p>
                <p><strong>🍲 المطبخ:</strong> ${city.Local_Cuisine}</p>
                <p><strong>🌳 طبيعة:</strong> ${city.Green_Spaces}</p>
            `;
            grid.appendChild(card);
        });
    });
}

// ميزة البحث
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allTravelData.map(country => ({
        ...country,
        Cities: country.Cities.filter(city => 
            city.City_Name.toLowerCase().includes(term) || 
            country.Country_Name.toLowerCase().includes(term)
        )
    })).filter(country => country.Cities.length > 0);
    
    displayData(filtered);
});

// تشغيل الجلب عند فتح الصفحة
loadAllData();