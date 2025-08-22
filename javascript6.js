var record = [{ 
"Name":"Gibo", 
"Age":16, 
"SkillSet" : [{ 
"Skill":"SAP UI5" 
},{ 
"Skill":"SAP HANA" 
}] 
}, { 
"Name":"Patrick", 
"Age":22, 
"SkillSet" : [{ 
"Skill":"SAP UI5" 
}, { 
"Skill":"SAP HANA" 
}, { 
"Skill":"SAP ABAP" 
}] 
}, { 
"Name":"MJ", 
"Age":24, 
"SkillSet" : [{ 
"Skill":"SAP HANA" 
}] 
}];


function mostskills(records) {
	let maxskill = records[0];

	for (let i = 1; i < records.length; i++) {
		if (records[i].SkillSet.length > maxskill.SkillSet.length) {
 			maxskill = records[i];
		}
	}
	return {
		Name: maxskill.Name,
                Age: maxskill.Age
  };
} 

let result = mostskills(record);
console.log(result);
