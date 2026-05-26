const fileInput =
document.getElementById("resumeFile");

const fileName =
document.getElementById("fileName");

fileInput.addEventListener("change", function(e){

  const file = e.target.files[0];

  if(!file) return;

  if(file.type !== "application/pdf"){

    alert("Please upload PDF file only");

    return;

  }

  fileName.style.display = "block";

  fileName.innerHTML =
    "✅ " + file.name + " uploaded successfully";

});

function analyzeResume(){

  const file =
    fileInput.files[0];

  const jobDescription =
    document.getElementById(
      "jobDescription"
    ).value.toLowerCase();

  if(!file){

    alert("Please upload resume");

    return;

  }

  if(jobDescription.trim() === ""){

    alert("Please paste job description");

    return;

  }

  document.getElementById(
    "loading"
  ).style.display = "block";

  setTimeout(() => {

    const skills = [

      "html",
      "css",
      "javascript",
      "react",
      "node",
      "express",
      "mongodb",
      "python",
      "java",
      "sql",
      "docker",
      "aws",
      "git",
      "github",
      "typescript",
      "tailwind",
      "api",
      "firebase"

    ];

    let matched = [];
    let missing = [];

    skills.forEach(skill => {

      if(
        jobDescription.includes(skill)
      ){

        matched.push(skill);

      }else{

        missing.push(skill);

      }

    });

    let score =
      Math.floor(
        (matched.length / skills.length)
        * 100
      );

    document.getElementById(
      "score"
    ).innerHTML = score + "%";

    // SCORE TEXT

    let scoreText = "";

    if(score >= 80){

      scoreText =
        "Excellent Resume Match 🚀";

    }
    else if(score >= 60){

      scoreText =
        "Good Resume Match 👍";

    }
    else{

      scoreText =
        "Need Improvement ⚠️";

    }

    document.getElementById(
      "scoreText"
    ).innerHTML = scoreText;

    // MATCHED SKILLS

    const matchedSkills =
      document.getElementById(
        "matchedSkills"
      );

    matchedSkills.innerHTML = "";

    matched.forEach(skill => {

      matchedSkills.innerHTML += `
        <div class="tag">
          ${skill}
        </div>
      `;

    });

    // MISSING SKILLS

    const missingSkills =
      document.getElementById(
        "missingSkills"
      );

    missingSkills.innerHTML = "";

    missing.forEach(skill => {

      missingSkills.innerHTML += `
        <div class="tag">
          ${skill}
        </div>
      `;

    });

    // SUGGESTIONS

    const suggestions =
      document.getElementById(
        "suggestions"
      );

    suggestions.innerHTML = "";

    if(missing.length > 0){

      missing.forEach(skill => {

        suggestions.innerHTML += `
          <li>
            Add ${skill} skill in your resume
            if you have experience with it.
          </li>
        `;

      });

    }else{

      suggestions.innerHTML += `
        <li>
          Your resume matches very well
          with the job description.
        </li>
      `;

    }

    document.getElementById(
      "loading"
    ).style.display = "none";

    document.getElementById(
      "results"
    ).style.display = "block";

  },2000);

}