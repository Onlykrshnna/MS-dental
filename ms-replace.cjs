const fs = require('fs');

const updateFile = (filePath) => {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');

    const replacements = [
        // Names
        [/Dr\. Harshal's dental Clinic/gi, "MS DENTAL CLINIC"],
        [/Dr\. Harshal's/gi, "MS DENTAL CLINIC"],
        [/डॉ\. हर्षल'स डेंटल क्लिनिक/gi, "MS DENTAL CLINIC"],
        [/Dr\. Harshal/gi, "Dr. Mateen Mufti"],

        // Locations
        [/Shop No\. 3, Pendse Bhawan, Tilak Rd, opposite Durvankur Dining Hall, Sadashiv Peth/gi, 'Rehman Shaheed Rd, Adowal Khurd, Gujrat'],
        [/Shop No\. 3, Pendse Bhawan, Tilak Rd/gi, 'Rehman Shaheed Rd, Adowal Khurd'],
        [/Located in: Pendse Bhawan/gi, 'Gujrat'],
        [/Sadashiv Peth, Pune/gi, 'Gujrat, Pakistan'],
        [/Sadashiv Peth/gi, 'Gujrat'],
        [/Pune, Maharashtra/gi, 'Gujrat, Pakistan'],
        [/Maharashtra/gi, 'Pakistan'],
        [/411030/gi, '50700'],
        [/GR6W\+79/g, 'H3P8+6M'],
        
        // Phone/Contact
        [/08888478098/g, '923314029777'],
        [/8888478098/g, '3314029777'],
        [/088884 78098/g, '+92 331 4029777'],
        [/info@drharshalsdental\.com/g, 'info@wa.me'],
        [/drharshalsdental\.com/g, 'wa.me'],
        
        // Rating
        [/276 patients/g, '157 patients'],
        [/276 reviews/gi, '157 reviews'],
        [/4\.9 · 276/g, '4.9 · 157'],
        [/276/g, '157'],
        
        // Map link
        [/MS\+DENTAL\+CLINIC\+Gujrat\+Pakistan/gi, 'MS+DENTAL+CLINIC+Gujrat+Pakistan']
    ];

    for (let [pattern, replacement] of replacements) {
        content = content.replace(pattern, replacement);
    }

    fs.writeFileSync(filePath, content);
};

updateFile('public/index.html');
updateFile('src/routes/index.tsx');
updateFile('package.json');
updateFile('package-lock.json');

// Extra fixes for public/index.html
let indexHtml = fs.readFileSync('public/index.html', 'utf8');

// Title Name Fix
indexHtml = indexHtml.replace(/<title>.*?<\/title>/gi, '<title>MS DENTAL CLINIC — Premium Dental Care | Gujrat, Pakistan</title>');
indexHtml = indexHtml.replace(/<div class="hero-label" id="heroLabel">.*?<\/div>/gi, '<div class="hero-label" id="heroLabel">MS DENTAL CLINIC · Gujrat, Pakistan</div>');

// Testimonials Replacement
const testTrackRegex = /<div class="test-track" id="testTrack">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;
const match = indexHtml.match(testTrackRegex);

const review1 = `
      <div class="test-card">
        <div class="test-card-stars">★★★★★</div>
        <p class="test-card-quote">"This is a great place to go take care of your teeth. The team was very professional examining and providing with solutions by priority. I had to do scaling and did a great job, I felt that I was in good hands. Highly recommend !"</p>
        <div class="test-card-author">
          <div class="test-card-avatar">MM</div>
          <div><div class="test-card-name">Moiza Maratab</div><div class="test-card-location">Gujrat</div></div>
        </div>
      </div>`;
const review2 = `
      <div class="test-card">
        <div class="test-card-stars">★★★★★</div>
        <p class="test-card-quote">"I recently had a root canal procedure done by Dr Mateen Salam at MS Dental Clinic, and I couldn't be more pleased with the experience. From the moment I walked into the clinic, the staff was incredibly welcoming and professional, putting me …"</p>
        <div class="test-card-author">
          <div class="test-card-avatar">KA</div>
          <div><div class="test-card-name">Khadija Arshad</div><div class="test-card-location">Gujrat</div></div>
        </div>
      </div>`;
const review3 = `
      <div class="test-card">
        <div class="test-card-stars">★★★★★</div>
        <p class="test-card-quote">"I had an exceptional visit at Ms Dental! The doctor was incredibly polite and evidently experienced. From the moment I walked in, I was greeted with professionalism and care. The service provided was top-notch, with thorough explanations …"</p>
        <div class="test-card-author">
          <div class="test-card-avatar">AR</div>
          <div><div class="test-card-name">Amad ur Rehman</div><div class="test-card-location">Gujrat</div></div>
        </div>
      </div>`;

if (match) {
    const newTestTrackInner = `
${review1}
${review2}
${review3}
<!-- Duplicate for infinite scroll -->
${review1}
${review2}
${review3}
    `;
    indexHtml = indexHtml.replace(match[1], newTestTrackInner);
}

// Brand dots
indexHtml = indexHtml.replace(/MS DENTAL CLINIC<span class="dot">\.<\/span>/gi, 'MS DENTAL CLINIC');

// Map link manual replace
indexHtml = indexHtml.replace(/Dr\+Harshals\+dental\+Clinic\+Sadashiv\+Peth\+Pune/gi, 'MS+DENTAL+CLINIC+Gujrat+Pakistan');

// Fix preloader
indexHtml = indexHtml.replace(/<span>MS<\/span> <span>DENTAL<\/span> <span>CLINIC<\/span> <span>DENTAL<\/span> <span>CLINIC<\/span>/gi, '<span>MS</span> <span>DENTAL</span> <span>CLINIC</span>');
indexHtml = indexHtml.replace(/<span>Dr\.\s*Mateen\s*Mufti's<\/span>/gi, "<span>MS DENTAL CLINIC</span>");

fs.writeFileSync('public/index.html', indexHtml);
console.log("Global replacements for MS DENTAL CLINIC complete.");
