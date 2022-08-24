export const validFormattedJsonInput = `{
	"name": "Nguyen Tan Phong",
	"email": "NguyentanphongLTV@gmail.com",
	"date_of_birth": "2008-07-21"
}`;

export const invalidFormattedJsonInput = `
	"name": "Nguyen Tan Phong",
	"email": "NguyentanphongLTV@gmail.com",
	"date_of_birth": "2008-07-21"
}`;

export const validMinifiedJsonInput = `{"name":"Nguyen Tan Phong","email":"NguyentanphongLTV@gmail.com","date_of_birth":"2008-07-21"}`;

export const invalidMinifiedJsonInput = `name":"Nguyen Tan Phong","email":"NguyentanphongLTV@gmail.com","date_of_birth":"2008-07-21"}`;

export const schema = `{ "name": "sample schema", "type": "object", "properties": { "name": { "title": "Name", "type": "string", "description": "Users full name supporting unicode but no emojis.", "maxLength": 20 }, "email": { "title": "Email", "description": "Like a postal address but for computers.", "type": "string", "format": "email" }, "date_of_birth": { "title": "Date Of Birth", "type": "string", "description": "Date of uses birth in the one and only date standard: ISO 8601.", "format": "date", "example": "1990–12–28" } }, "required": [ "name" ] }`;

export const SampleData = {
  jsonInput: validMinifiedJsonInput,
  schema,
};
