 import {note,is,pass,buffer,merge,undefine,slip,prune,expect,whether,produce,swap,crop,drop,flip,infer,stash,tether,rotate,abort,exit} from "./Blik_2026_control.js";
 import {prompt} from "./Blik_2026_source.js";
 import module from "./Blik_2026_module.js";

 whether(is("object"),produce(swap(`
 Command only transmits external context to procedures declared in modules. 
 Importing it among modules is pointless. `),Error,abort))(typeof modules);

 let [specifier,...context]=process.argv.slice(2);
 let command=context.length?infer(...context):pass(produce(prune(({1:value})=>value,0,0),slip(globalThis),merge));

 produce(prompt,"specifier",module,"namespace",command,note)({specifier});
