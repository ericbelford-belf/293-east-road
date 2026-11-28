const atlas = document.getElementById('aerial');
const years = ['1990s', '2021', '2025'];
atlas.innerHTML = '<p class="atlasIntro">Follow the same clearing across three Massachusetts aerial surveys. Select a year, or slide between the earliest and latest photographs.</p><div class="yearBar" aria-label="Aerial view"></div><div class="aerialFrame"><img id="base" alt=""><div id="past"><img src="assets/aerial-1990s.jpg" alt=""></div><div id="divider"></div><span class="north" aria-hidden="true">↑ N</span></div><div id="compareControls"><label for="slide">1990s</label><input type="range" id="slide" min="0" max="100" value="50" aria-label="Share of view showing 1990s imagery"><span>2025</span></div><div class="atlasMeta"><span id="dateLabel" aria-live="polite"></span><span>MassGIS · North up · View width ≈ 297 m</span></div><div id="atlasSources" class="sources"></div>';
const frame = atlas.querySelector('.aerialFrame');
const base = document.getElementById('base');
const yearsBar = atlas.querySelector('.yearBar');
const slider = document.getElementById('slide');
function reveal() {
  document.getElementById('past').style.clipPath = 'inset(0 '+(100-slider.value)+'% 0 0)';
  document.getElementById('divider').style.left = slider.value+'%';
}
function showYear(year) {
  const compare = year === 'Compare';
  const baseYear = compare ? '2025' : year;
  base.src = 'assets/aerial-'+baseYear+'.jpg';
  base.alt = 'Aerial photograph of the buildings, access road, woodland and clearing at 293 East Road, '+baseYear;
  frame.classList.toggle('comparing',compare);
  document.getElementById('compareControls').hidden = !compare;
  document.getElementById('dateLabel').textContent = compare ? '1990s at left · Spring 2025 at right' : (year === '1990s' ? '1990s aerial series' : 'Spring '+year+' aerial survey');
  for (const btn of yearsBar.children) btn.setAttribute('aria-pressed',btn.textContent === year);
  document.getElementById('atlasSources').innerHTML = (compare ? ['1990s','2025'] : [year]).map(y=>'<a href="https://www.mass.gov/info-details/massgis-data-'+y+'-aerial-imagery">MassGIS '+y+' imagery notes ↗</a>').join('');
}
for (const year of [...years,'Compare']) {
  const button = document.createElement('button');
  button.textContent = year;
  button.onclick = ()=>showYear(year);
  yearsBar.append(button);
}
slider.oninput = reveal;
reveal();
showYear('Compare');
