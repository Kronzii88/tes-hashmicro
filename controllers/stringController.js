exports.show = (req, res) => {
  res.render("string-comparison", {
    title: "String Comparison",
    formData: {},
    result: null,
    error: null,
    currentPage: "comparison",
  });
};

exports.compare = (req, res) => {
  const { input1 = "", input2 = "", caseType = "sensitive" } = req.body;
  input1 = input1.trim();
  input2 = input2.trim();

  if (!input1 || !input2) {
    return res.render("string-comparison", {
      title: "String Comparison",
      formData: req.body,
      result: null,
      error: "Both input fields are required", // 👈 added
      currentPage: "comparison",
    });
  }

  const result = {
    input1,
    input2,
    caseType,
    matchedChars: [],
    totalChars: 0,
    percentage: 0,
    details: "",
  };

  const arr1 = input1.split("");
  result.totalChars = arr1.length || 0;

  let s2 = input2;
  if (caseType === "insensitive") s2 = s2.toLowerCase();

  let matchedPositions = 0;
  const matchedUnique = [];

  for (let i = 0; i < arr1.length; i++) {
    let ch = arr1[i];
    if (caseType === "insensitive") ch = ch.toLowerCase();

    let found = false;
    for (let j = 0; j < s2.length; j++) {
      let target = s2[j];
      if (caseType === "insensitive") target = target.toLowerCase();
      if (ch === target) {
        found = true;
        break;
      }
    }

    if (found) {
      matchedPositions += 1;
      if (matchedUnique.indexOf(arr1[i]) === -1) matchedUnique.push(arr1[i]);
    }
  }

  const percentage =
    result.totalChars === 0
      ? 0
      : Math.round((matchedPositions / result.totalChars) * 10000) / 100;
  result.matchedChars = matchedUnique;
  result.percentage = percentage;
  result.details = `${matchedPositions} of ${result.totalChars} characters from input1 were found in input2.`;

  res.render("string-comparison", {
    title: "String Comparison",
    result,
    error: null, // 👈 ensure always defined
    formData: req.body,
    currentPage: "comparison",
  });
};
