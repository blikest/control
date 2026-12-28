
 import {relate} from "./Blik_2026_source.js";

 export async function reexport(modules,relation)
{let statements=Object.entries(modules).map(([source,names])=>
 names.reduce((exports,name,index,names)=>
 exports+(index&&names[index-1]?",":"")+(index===1?"{":"")+name
," export ")+(names.length>1?"}":"")
+" from \"./"+(relation?relate(source,relation):source)+"\";");
 return statements.join("\n ");
};

