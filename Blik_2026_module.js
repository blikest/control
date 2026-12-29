 import {note,has,disclose,measure,when,agent,features,pass,command,spawn,observe,unzip,zap,sort,is,extract,match,tally,collapse,spill,surge,collect,rank,flatten,dependency,search,each,conjure,exit,not,tag,flip,index,abort,compose,combine,whether,undefine,expect,buffer,cede,produce,either,slip,crop,drop,swap,lift,push,merge,record,infer,stash,tether,rotate,prune,sum,minor,float,deduce} from "./Blik_2026_control.js";
 import {bug,path,locate,relate,rebase,url,filename,attribute,annotate,access,purge,fetch,persist,folder,location,address,file} from "./Blik_2026_source.js";
 import {colors,defined,expressions,something,modular,simple,array,string} from "./Blik_2026_predicate.js";
 import {SourceTextModule,SyntheticModule,createContext,isContext} from "vm";
 import {reexport} from "./Blik_2026_meta.js";
 import module from "./Blik_2026_module.js";

 export var modules=observe.call({},crop(1,combine(buffer(monitor,note),Reflect.set)));
 export var sources=await produce(locate,true,access,JSON.parse)("./sources.json",address);
 export var inspector;

 export var resolve=produce(url,"href");
 var specify=produce(infer(relate,address),expressions.local,"","replace");
 var precedent=produce(path,modules,flip,tether(search));
 var redirect=produce(specify,sources,flip,tether(search),when(something));
 export var retrieve=whether(match(/^node:/)
,produce(push(address),crop(2),flip,tether(command)),either
(produce(precedent,search("source")),buffer
(produce(crop(1),true,access)
,produce(drop(1),stash(redirect,0),patriate)
)
));
 var target=whether(tally(4),tag(["identifier","peer","attributes"]));
 var check=buffer(whether(match({status:"evaluated"}),({namespace,identifier})=>prove(namespace,undefined,/^file:/.test(identifier)?relate(identifier,import.meta.url):identifier).then(disclose)),console.error);
 var recurse=produce(stash(infer("attributes"),2),stash(infer("specifier"),0,1),slip("./Blik_2026_module.js","default"),command);
 var link=pass(whether
(has("moduleRequests")
,produce(stash(produce
(whether(tally(2),crop(-1,infer(sum,1)),push(1))
,combine("moduleRequests","identifier","context",drop(1)),lift
,zap,deduce(float,tether(each,produce(crop(-1),recurse))),collect
),1),"linkRequests")
,infer("link",recurse)
));
 var store=produce(stash(produce("identifier",resolve,path,"module",index),1),crop(2),modules,rotate(1),merge);
 var cache=produce(combine("createCachedData",produce("identifier",resolve,path,"virtual",index)),modules,rotate(1),merge);
 var enlist=whether((address,peer)=>peer,produce(combine
(swap(modules),produce(path,index,conjure(Set))
,produce(drop(1),path,"imports",index),swap(0)
),lift,merge
));

 export default produce
(stash(resolve,0,1),pass(enlist),either(produce(precedent,search("module")),produce
(pass(report),stash(retrieve),target,rotate(1)
,stash(interpret,0,3),pass(store),buffer(produce(link
,pass(whether(is(SourceTextModule),cache))
,pass(whether
(produce(index,match({1:undefined}))
,produce(combine("instantiate","evaluate"),lift)
))
,pass(check),crop(1)
),(fail,{identifier})=>abort(forget(path(identifier))||fail))
))
);

 export async function interpret(source,target,context={},depth=0)
{// uses --experimental-vm-modules. 
 let {attributes,peer=folder(import.meta.url)+"/",identifier=target}=target;
 let {protocol,host,port,pathname:absolute,href:address}=url(identifier,peer);
 merge(modules,{[path(address)]:{source}},0);
 if(attributes?.type==="json"||identifier?.endsWith(".json"))
 source="export default "+source;
 if(!isContext(context))
 context=createContext([external,{modules},context].reduce(merge));
 let cachedData=await modules[absolute]?.virtual;
 return modular(source)
?await produce(combine(Object.keys,produce(slip(synthesize),tether)),{identifier:absolute,context},conjure(SyntheticModule))(source)
:produce(merge,source||"",flip,conjure(SourceTextModule))(
 {importModuleDynamically:compose(crop(3),push(context),each({1:search("identifier")}),module,"namespace")
 ,initializeImportMeta:infer(merge,{url:address})
 },{identifier:address,context,cachedData});
};

 export function synthesize(module)
{Object.entries(module).reduce((module,entry)=>
 module.setExport(...entry)||module
,this);
};

 async function patriate(source,target)
{if(string(source))
 return access(source,true);
 let local=rebase("./"+filename(target),location+"/")+"/";
 await persist({},local);
 let clean=pass(buffer(produce(swap(local),purge,"purged sources of ",flip,"concat",note.bind(2)),note));
 let [bundles]=await buffer(prune(infer(part,local),0,1),clean)(source);
 note(bundles)
 merge(modules,{[target]:
 {bundle:bundle(bundles.length>1
?access(local+"/reexports.js",reexport(bundles))
:produce(true,access,target,persist)(bundles[0]))
 }});
 await module(input[0],format);
};

 async function part(scope,local,[commit,source],{0:remote,length:depth})
{if(!depth)if(simple(source))return source;else remote=commit;
 let target=rebase("./"+Object.keys(scope).indexOf(commit),local);
 await persist({},target);
 let {protocol,host,pathname}=url(remote);
 let [,author,project,...route]=decodeURI(pathname).split("/");
 let compressed=match(route,["tarball"])&&path(local.slice(0,-1)+".tar.gz");
 let filter=route.join("/").split(" ").filter(Boolean);
 let address=[protocol,"",host,author,project,compressed?filter.shift():[]].flat().join("/");
 let {namespace:rad}=await module("./Blik_2026_radicle.js");
 compressed
?await compose
(pass(buffer(crop(1,access),tether(download)))
,drop(1),pass(infer(decompress,target,filter))
,purge,pass(note.bind(1,"Deleted source: "))
)(address,compressed)
:await produce
(buffer(expect(buffer(rad.checkout,uncheckout),0,5),note.bind(1))
,done=>access(target,false).then(done=>
 note.call(2,"Downloaded source from",address,"to",target)).catch(fail=>
 abort(exit(done,fail)))
)(address,target,commit,filter);
 let entries=await [source].flat().reduce(record(input=>string(input)
?infer("map",input=>rebase("./"+input,target+"/"))(/\/$/.test(input)
?compose.call(rebase("./"+input,target),list,Object.keys
,infer("map",name=>rebase(name,input)),infer("filter",name=>/\.js$/.test(name)))
:[input])
:input),[]);
 let {input=[],format=[],patches=[]}=[entries.flat()].flat().map(function sort(part)
{let field=string(part)?/\.patch$/.test(part)?"patches":"input":"format";
 return {[field]:[part]};
}).reduce((entries,entry)=>merge(entries,entry,0),{});
 format=format.reduce(merge,{});
 if(input.length&&patches.length)
 await [patches].flat().reduce(record(compose
(drop(1,2),true,access,rad.patch,push(folder(input[0])),rad.apply
)),[]);
 let scripts=[format.scripts].flat().filter(Boolean);
 if(scripts.length)
 await scripts.reduce(record(script=>
 note.call(3,"running "+script+" for "+target+"...")&&
 compose.call("./"+script,target,rebase,command.bind(import.meta.url),"default",module=>
 note.call(2,script+" for "+target+":",module)))
,[]).catch(combine(note.bind(1,scripts.join(", ")+":"),compose(exit,abort)));
 let [addon,rust]=[".gyp",".rs"].map(extension=>input[0].endsWith(extension));
 if(addon||rust)
 input=[await buffer(addon?make:combine(wasm,drop(1)),compose(note,exit,abort))(input[0],format)];
 return address;
};

 function download(source,target)
{return compose.call(source,buffer(expect(fetch,0,5),compose(note,exit,abort)),whether(match({status:200})
,compose("arrayBuffer",Buffer.from,target,buffer(persist,fail=>note(fail)&&access(target)))
,produce(combine(swap("Failed to fetch "+source+":"),"status","text"),"concat",exit,abort)));
};

 var uncheckout=combine
(compose(drop(1,1,[]),({stack},record,address)=>record.push(note.call(1
,record.length+1+"/5 attempt to checkout "+address+": "+stack)))
,compose(drop(1,2),buffer(purge))
,compose(exit,abort)
);

 export async function bundle(source,parts)
{if(!source)return;
 let [input,...multientry]=[source].flat();
 if(multientry.length)
 throw Error("Bundling requires singular entry point. Multiple sources must be exposed through reexports.");
 let path=await import("path");
 let relation=path.dirname(input);
 let formats=parts.map(({format})=>prune.call(format,([field,alias],trace)=>
 trace.slice(-2).includes("alias")&&string(alias)&&/^\./.test(alias)&&
 // aliases are relative to "location", so offset external ones (not sharing bundle route) 
 // to "relation" in transform to match by reference for exclusion in resolution below. 
 [path.resolve(location,alias),relation].map(address=>
 path.relative(location,address).split("/")).reduce(([route],[bundle])=>route!==bundle)
?"./"+path.relative(location,path.resolve(relation,alias))
:alias));
 let route=address=>path.relative(location,address).split("/");
 let plugins=await compose.call
 // rollup plugins shall be deprecated in favor of Interface source formats. 
(formats,tether(prune,([field,value])=>/^\./.test(field)?value:undefined,true,1)
,Object.entries,infer("reduce",record(([plugin,settings])=>command.call(import.meta.url,plugin,"default",settings)),
[{transform:(source,address)=>compose.call
("url","pathToFileURL",address,command.bind(import.meta.url),"href"
,{format:formats[route(address)[1]]}
,load,(code,map={mappings:''})=>({code,map})
),resolveId(source,client)
{return client
?/^\./.test(source)
?[path.resolve(path.dirname(client),source),relation].reduce((address,relation)=>
 // ignore external aliases. 
 route(client).reduce((source,entry,index,route)=>
 Object.values(relevant(parts[entry]?.format.alias||
 parts.map(({format})=>format).reduce(merge,{})
,route.splice(2).join("/")))).includes("./"+path.relative(relation,address))
?false
:extend(address.replace(/\/$/,"")))
:null
:null
}}
])
);
 note.call(3,"bundling "+source+"...");
 let {namespace:rollup}=await module("./Harris_2015_rollup.js");
 let bundle=await rollup({input,plugins,...format.input});
 let {output:[{code}]}=await bundle.generate({format:"module",inlineDynamicImports:true,...format.output});
 let modifications=Object.values(formats).map(({modify})=>modify).reduce(merge);
 return edit(code,modifications);
};

 export function relevant(scope,term)
{return Object.fromEntries(Object.entries(scope).flatMap(([field,value])=>!string(value)
?["ends","starts"].some(side=>term[side+"With"](field))?Object.entries(value):[]
:[[field,value]]));
};

 async function make(source,{edit:edits={}})
{let path=source.split("/");
 let file=path.pop();
 let binding=await access(source,true);
 if(Object.keys(edits).length)
 await compose(edits,edit,slip(source),true,access)(binding);
 let {1:target}=binding.match(/["']target_name["']: *["'](.*)["']/);
 await buffer(compose(spawn.bind(true),note),compose(exit,abort))("node-gyp","-C",path.join("/"),"configure","build");
 return path.join("/")+"/build/Release/"+target+".node";
};

 async function wasm(source,{edit:edits={}})
{// compile a Rust crate to wasm32 (cargo) then process it through wasm-bindgen for a js binding.
 if(Object.keys(edits).length)
 await compose(edits,edit,slip(source),true,access)(await access(source,true));
 let attempts=folder(source).split("/").map((field,index,path,base=path.slice(0,path.length-index-1))=>
 compose(slip(base.join("/")),"concat",stash(infer(access,true))));
 let [cargo,manifest]=await either(...attempts)("/Cargo.toml");
 if(!manifest)
 abort(exit(Error("no Cargo.toml found above "+source)));
 let {1:target}=manifest.match(/name = "(.*)"/);
 let workspace=await command.call(import.meta.url,"os","tmpdir")+"/"+target+"-target";
 await spawn.call(true,"rustup","target","add","wasm32-unknown-unknown");
 await spawn.call(true,"cargo","build","--manifest-path",cargo,"--target","wasm32-unknown-unknown","--target-dir",workspace,"--release");
 let lockfile=await access(folder(cargo)+"/Cargo.lock","binary").then(String);
 let {1:bindgen}=lockfile.match(/name = "wasm-bindgen"\nversion = "(.*)"/);
 let binder=workspace+"/wasm-bindgen";
 await access(binder).catch(fail=>produce
(fetch,"arrayBuffer",Buffer.from,binder,"wasm-bindgen",decompress
,0o755,command.bind(import.meta.url,"fs","chmodSync")
)("https://github.com/wasm-bindgen/wasm-bindgen/releases/download/"+bindgen+"/wasm-bindgen-"+bindgen+"-"
+{"linux-x64":"x86_64-unknown-linux-musl","linux-arm64":"aarch64-unknown-linux-gnu"
 ,"darwin-x64":"x86_64-apple-darwin","darwin-arm64":"aarch64-apple-darwin"
 ,"win32-x64":"x86_64-pc-windows-msvc"
 }[globalThis.process.platform+"-"+globalThis.process.arch]+".tar.gz"));
 let entry=workspace+"/wasm32-unknown-unknown/release/"+target.replace(/-/g,"_")+".wasm";
 await buffer(compose(spawn.bind(true),note),compose(exit,abort))(binder,entry,"--target","web","--out-dir",path(relate("./pkg",cargo)),"--out-name","index");
 //await command.call(import.meta.url,"fs","promises","rm",workspace,{recursive:true,force:true});
 let [local]=source.replace(location+"/","").split("/");
 await persist(await access(path(relate("./pkg/index_bg.wasm",cargo)),"binary"),location+"/"+local+".wasm",true);
 return path(relate("./pkg/index.js",cargo));
};

 async function monitor(scope,location)
{if(!location.startsWith("/")||location in scope)
 return;
 return command.call(import.meta.url,"fs","watch",location,buffer(tether(async function(scope,event,filename)
{this.close();
 console.warn("File "+event+": "+filename);
 let file=location;
 let local=await dependency.call(scope,file,"imports");
 let remote=await scope[file]?.maps?.map(file=>
 dependency.call(scope,file,"imports")).reduce(merge,local)||local;
 await reload(remote,scope);
},scope),note));
};

 async function* crawl(modules)
{yield* Object.entries(modules).map(async function*([file,peer])
{let peers=Object.keys(peer);
 let terminal=!peers.length;
 yield each.call(rank(terminal?[undefined]:peers),peer=>
 [peer&&rebase("."+peer,import.meta.url),"."+file].reduce((peer,specifier)=>
 compose(buffer(command.bind(peer)),module=>[specifier,module,peer])(specifier)));
 if(!terminal)
 yield crawl(peer);
});
};

 export function bust(module){return [module].flat().map(module=>delete modules[module]);};

 export async function reload(modules,scope)
{// Export declarations updated over CDP, expressions by 'reexpress' exports.
 let live=agent.node
?Array.from(flatten(modules)).map(path=>[path,scope[path]?.module?.namespace,scope[path]?.module])
:await produce(crawl,spill,surge,collect)(modules);
 let changed=Object.keys(modules);
 let peers=Array.from(new Set(Object.values(modules).flatMap(peers=>flatten(peers))));
 console.warn("Redeclaring functions in "+changed+".\nPeers may need reexpression: "+peers);
 if(agent.node)
 live.forEach(([path])=>changed.includes(path)?bust(path):delete scope[path]?.module);
 else
 // serviceworker cache tests conditional fetch against server memory, but only checks itself periodically. 
 await compose.call(await navigator.serviceWorker?.getRegistrations()||[]
,infer("forEach",registration=>
 [registration.active,registration.waiting,registration.installing].filter(Boolean).forEach(worker=>
 changed.includes(worker.scriptURL.replace(location.origin,""))&&
 registration.update())));
 await attach().then(()=>changed.reduce(record(redeclare),[])
,()=>console.warn("No Chrome protocol session to redeclare modules."));
 // timestamp suffix busts V8's own resolution cache,
 // stripped by Interface/resolve for its own record.
 return live.reduce(record(async([specifier,past,origin])=>
 // origin is the importer on clients, and the recorded module in Node. 
{if(!past?.reexpress)
 return;
 console.log("Reexpressing "+specifier);
 if(!agent.node)
 return past.reexpress(await command.call(origin,specifier+"?bust="+Date.now()));
 let next=await buffer(module,note)(specifier);
 scope[specifier].module=origin;
 return next?.namespace&&past.reexpress(next.namespace);
}),[]);
};

 export async function attach(port,host="localhost")
{// isomorphic CDP session over a raw WebSocket - identical whether `port` names
 // the server's own --inspect port or the browser's --remote-debugging-port.
 if(inspector)
 return inspector;
 // a page can't read its own browser's /json cross-origin (Chrome never grants
 // it, by design) - Static's /inspect route fetches it server-side instead.
 let controller=new AbortController();
 compose(wait(3000),[Error("Inspecting "+host+":"+port+" timed out.")],"abort")(controller);
 let {webSocketDebuggerUrl:url,id:targetId}=await control(controller,compose(drop(1),fetch,"text",JSON.parse,targets=>globalThis.window
?targets.find(({url})=>url===window.location.href)
:targets[0]),globalThis.window?"/inspect":"http://"+host+":"+port+"/json");
 let WebSocket=globalThis.WebSocket||
 await import("./einaros_2011_ws.js").then(({default:WebSocket})=>WebSocket);
 inspector=new WebSocket(url);
 await revert((resolve,reject,session)=>
 observe.call(session,{open:resolve,error:reject},{once:true}))(session);
 observe.call(session,{message({data})
{let message=JSON.parse(data);
 if(message.method!=="Debugger.scriptParsed")
 return;
 modules[message.params.url]=message.params.scriptId;
 console.debug(colors.dim+"Inspecting module:\n "+message.params.url+colors.steady);
}});
 let {sessionId}=await post(session,"Target.attachToTarget",{targetId,flatten:true}).catch(debug);
 await post(session,"Debugger.enable",{},sessionId);
 console.log("Inspecting: "+url+".");
 return merge(inspector,{sessionId});
};

 export function compile(source,format)
{return compose.call(source,true,access,parse,format,serialize);
};

 export async function prove(namespace,proof,target=namespace)
{// compose proofs defined in namespace. 
 if(string(namespace))
 namespace=await command(namespace);
 proof=proof||namespace.proof||{};
 let assert=await import("assert");
 let noncondition=either(not(defined),simple,is([array,infer("some",({range})=>range)]));
 let fails=await [proof].reduce(function prove(term,proof,depth,path)
{let {scope,context=[],domain=[],law=[],range,benchmark}=proof;
 benchmark=benchmark&&measure(path.join("/"))
 return noncondition(range)
?compose(Object.entries,infer("reduce",record(([name,proof])=>
 prove(term[name]??term,proof,depth+1,[depth?path:[],name].flat())),[]),"flat")(proof)
:buffer(produce
(...[domain].flat(),benchmark
,buffer(scope?tether(term):term),benchmark
,...[law].flat(),assert[range]||range,swap({})
),({stack})=>(benchmark?.(),{[path.join("/")]:stack}))(...[context].flat());
},namespace);
 fails=fails.reduce(merge,{});
 let format=compose((item,order,items)=>
 [item,order,Math.max(...items.map(({length})=>length))]
,([item,order,length])=>
 item+(order%Math.floor(globalThis.process.stdout.columns/length)
?" ".repeat(length-item.length):"\n"));
 let report=[fails,proof,namespace].map((subject,index)=>
 Object.keys(subject).map(index?field=>field:field=>field.match(/(.*?)(\/|$)/)[1])
).map((names,index,groups,past=groups.slice(0,index).flat())=>
 names.filter(name=>!past.includes(name))
).map((names,index)=>names.length&&
["\x1b["+["31mFAIL:","32mPASS:","34mSKIP:"][index]
,...names.slice(0,index>1?15:undefined).concat(index>1&&names.length>15?"...":[])
].map(format).join("")).filter(Boolean).join("\n")+"\x1b[0m\n";
 let {length}=Object.keys(fails);
 let groups={[colors[length?"red":"green"]+"Tested "+target+colors.steady]:[report,fails]};
 return length?abort(exit("Failed proof on "+target,disclose(groups))):groups;
};

 function report(...route)
{console.log(
 "Export "+route.slice(0,2).filter(string).map(address=>
 /^file:/.test(address)?relate(address,import.meta.url):address).join(" to "));
};

 function forget(file)
{// take modules that failed to load off the record, along with their imports. 
 let {module,imports=[]}=modules[file]||{};
 if(!module||module.status==="evaluated")
 return;
 delete modules[file].module;
 imports.forEach(file=>forget(file));
};

 export var external=
 {URL,Object,Blob,Reflect,Buffer,TextEncoder,TextDecoder,AbortController
 ,setTimeout,setInterval,atob,global,performance
 ,console:globalThis.console
 ,process:
 {env:{},argv:globalThis.process.argv,execArgv:[]
 ,stdin:globalThis.process.stdin,stdout:globalThis.process.stdout,stderr:globalThis.process.stderr
 ,version:globalThis.process.version,versions:globalThis.process.versions
 ,cwd:process.cwd
 ,nextTick(term){term();}
 }//,globalThis,navigator:{},crypto
 //,isNaN,Object,Function,Promise,String,Array,Boolean,ArrayBuffer
 //,Math,Error,JSON,Date,Symbol,ReadableStream,WritableStream,RegExp
 };

 export var proof=
 {relevant:{context:[{a:"x",".js":{b:"y"},".ts":{c:"z"}},"file.js"],law:[{a:"x",b:"y"}],range:"deepEqual"}
 ,bust:{context:["missing"],law:[[true]],range:"deepEqual"}
 ,interpret:{context:["export var a=1;","node:interpreted"],law:["namespace","a",1],range:"equal"}
 ,prove:{context:[{f:a=>a},{f:{context:[1],law:[1],range:"equal"}},"sample"],law:[Object.keys,"length",1],range:"equal"}
 ,resolve:
 {relative:{context:["./a.js","file:///b/c.js"],law:[collect,["file:///b/a.js","file:///b/c.js"]],range:"deepEqual"}
 ,bare:{context:["path","file:///b/c.js"],law:[collect,["node:path","file:///b/c.js"]],range:"deepEqual"}
 ,attributes:{context:["./a.json","file:///b/c.js",{type:"json"}],law:[collect,["file:///b/a.json","file:///b/c.js",{type:"json"}]],range:"deepEqual"}
 }
 ,retrieve:
 {file:{context:[import.meta.url],law:[source=>source.includes("export default produce"),true],range:"equal"}
 ,node:{context:["node:path",import.meta.url],law:[({sep})=>sep,"/"],range:"equal"}
 }
 };
