 import {compose,buffer,command,zap,lift,extract,note,cede,observe,record,control,revert,each,swap,produce,combine,either,pass,crop,drop,slip,when,range,infer,stash,tether,whether,rotate,match,not,is,exit,abort,collect,prune,merge,conjure} from "./Blik_2026_control.js";
 import {array,binary,compound,expressions,string} from "./Blik_2026_predicate.js";

 export var {protocol,origin,pathname:address}=new URL(import.meta.url);
 export var [name,location]=combine(file,folder)(address);
 export var remote=match(protocol,"http:");

 export var authors=["Blik"];
 export var years=range(2019,new Date().getFullYear());
 export var tributes=authors.flatMap(author=>years.map(year=>"/"+author+"_"+year));
 export var notations=["","/index"].flatMap(path=>["js","ts","jsx","tsx","d.ts"].map(extension=>[path,extension?".":"",extension].join("")));

 export var url=produce(whether
([string,match({constructor:{name:"IncomingMessage"}})]
,whether([match(/^[\/\.]/),not(match(expressions.protocol))],rebase,infer("replace",/^/,"node:"))
,({client:{encrypted},headers:{host},url})=>
 "http"+(encrypted?"s":"")+"://"+host+url
,compose(exit,abort)
),conjure(URL));

 export var query=compose
(whether(string,url,when(is(URL))),"searchParams","entries",Array.from,Object.fromEntries
,tether(prune,([field,value])=>buffer(JSON.parse,()=>value)(value),0,0)
);

 export function path(request)
{let address=!string(request)?"http://"+request.headers.host+request.url:request;
 return new URL(address).pathname.replace(/\/*$/g,"");
};

 export function folder(address){return address.split("/").slice(0,-1).join("/");};

 export function file(address){return address.split("/").at(-1);};

 export function filename(address){return file(address).split(".").at(0);};

 export function relate(target,source=import.meta.url)
{// follow address from relation. 
 [source,target]=[source,target].map(address=>url(address));
 let origin=tether(extract,["protocol","host"],0);
 produce(each(origin),when(match))(source,target);
 [source,target]=each(produce("pathname",infer("split","/")))(source,target);
 let index=source.findIndex((field,index)=>target[index]!==field)+1||source.length;
 let distance="../".repeat(source.length-index)||"./";
 return distance+target.slice(index-1).join("/")
};

 export function rebase(address,relation=import.meta.url)
{// adjust relation to address path. 
 if(expressions.protocol.test(address))
 return address;
 let {protocol,host,pathname:path}=url(relation);
 let relative=expressions.relative.test(address);
 return protocol+"//"+host+address.split("/").reduce((path,field,index)=>
 field!==path[index]&&field!=="."
?path[field===".."?"pop":"splice"](relative?path.length:index,Infinity,field)&&path
:path,folder(path).split("/")).join("/");
};

 export var attribute=produce
(address,url,"pathname",combine(folder,file)
,either(...tributes.map(tribute=>compose(drop(1,1,tribute,"_"),"concat",access)))
);

 export var annotate=either(...notations.map(notation=>
 produce(notation,"concat",either(access,attribute))));

 export async function locate(specifier,relation=import.meta.url)
{// find boundary in deep "module/namespace" paths. 
 let {protocol,pathname,route=pathname.split("/")}=url(specifier,relation);
 if(protocol!=="file:")
 return specifier;
 let find=either(access,attribute,annotate);
 return route.slice(1).reduce((past,file,index,route,path="/"+route.slice(0,index+1).join("/"),left=route.length-index-1)=>past.catch(fail=>
 find(path).then(file=>left&&agent.node&&file.isDirectory()
?abort(exit(path+" is a directory."))
:cede(file.path,...route.splice(index+1))))
,Promise.reject());
};

 export async function access(file,encoding,content)
{// access folder/file's metadata, content with specified encoding, or overwrite its content. 
 if(!string(file))
 file=file.path;
 when(string)(file);
 if(file.startsWith("http"))
 return compose(fetch,whether(compose("status",is(200)),"text",compose("text",exit,abort)))(file);
 if(file.startsWith("file:"))
 file=new URL(file).pathname;
 let {promises:fs}=await import("fs");
 if(!encoding)
 return merge(await fs.stat(file),{path:file});
 if(/\/$/.test(file))
 return fs.readdir(file,{withFileTypes:true});
 if(content)
 return fs.writeFile(file,...binary(content)
?[basic(encoding)?JSON.stringify(encoding):encoding,'utf8']
:[content,encoding]).then(written=>file);
 let buffer=await fs.readFile(file);
 if(["binary",1].includes(encoding))
 return buffer;
 content=buffer.toString([true,"object"].includes(encoding)?"utf8":encoding);
 if(encoding==="object")
 return JSON.parse(content);
 return content;
};

 export async function persist(body,path,force)
{if(!path)
 abort(exit(Error("Unspecified persistence target")));
 if(!is(Buffer)(body))
 path=url(path).pathname;
 if(!string(body))
 return persist("",path.replace(/[^\/]$/,end=>end+"/")).then(path=>
 Object.entries(body).reduce((folder,[field,file])=>
 folder.then(folder=>file
?Array.isArray(file)
?persist(file.join(""),path+field).catch(fail=>fail.message)
:persist(file,path+field+"/").catch(({message})=>({}))
:null).then(file=>Object.assign(folder,{[field]:file}))
,Promise.resolve({})));
 let {promises:fs}=await import("fs");
 let directory=/\/$/.test(path);
 if(directory)return fs.mkdir(path).catch(fail=>fail).then(done=>path);
 let transaction=force?fs.appendFile:fs.writeFile;
 let descriptor=await fs.open(path,"wx").catch(fail=>fail);
 globalThis.process.stdout.clearLine?.();
 globalThis.process.stdout.write(("\rwriting "+path).slice(0,globalThis.process.stdout.columns));
 if(!is(Error)(descriptor))
 return await descriptor.writeFile(body).finally(descriptor.close.bind(descriptor)).then(write=>path);
 if(!force)throw descriptor;
 let append={append:"a"}[force];
 descriptor=await fs.open(path,append||"r+");
 if(descriptor instanceof Error)return descriptor;
 let close=descriptor.close.bind(descriptor);
 if(!append)
 await descriptor.truncate().catch(combine(close,compose(exit,abort)));
 await transaction.call(fs,descriptor,body,"utf8").finally(close);
 return path;
};

 export function purge(address)
{if(!address.includes(location))
 throw Error("Refusing to purge outside of location: "+address);
 let {pathname:path}=url(address);
 return compose.call(command.call(import.meta.url,"fs","promises"),infer("rm",path,{recursive:true,force:true}),swap(path));
};

 export async function fetch(request,{method,body,headers}={})
{if(globalThis.window)
 return globalThis.window.fetch(...arguments);
 let address=string(request)?request:request[is(URL)(request)?"href":"url"];
 if(/^[\/\.]+/.test(address))
 address=relate(address,!this?await command.call(import.meta.url,"./Blik_2023_fragment.js","window").then(({location:{origin}})=>origin):this);
 let {protocol,host,hostname,pathname,search,port}=new URL(address);
 if(protocol==="file:")
 return access(pathname,"binary").then(body=>
 stage({body,status:200,headers,type:mime(pathname)},address));
 return revert((respond,reject,request,body)=>compose
(infer(command.bind(import.meta.url),"request",request,function forward(response)
{let {statusCode:status,headers}=response;
 let body=[];
 observe.call(response
,{data:record(body=>body).bind(body)
 ,error:compose(note,reject)
 ,end:compose
(swap(body),body=>Buffer.concat(body,sum(body.map(({length})=>length))),buffer([302,308].includes(status)
?compose(swap({...request,url:headers.location}),fetch)
:compose(body=>({body,status,headers,type:headers["content-type"]}),request,stage)
,reject),respond
)});
})
,tether(observe
,{error(fail){this.destroy();reject(fail);}
 ,timeout(fail){this.destroy();reject(fail||Error("timeout: "+this.path));}
 ,close:infer("destroy")
 }),body,"end"
)(request.agent.protocol.replace(/:/,"")))(
 {path:pathname+search,port,headers
 ,method:method||request?.method?.toUpperCase()||"GET"
 ,agent:await peer(protocol.replace(/:/,""))
 },body||request.body);
};


 export var compress=revert((revert,reject,buffer)=>
 command.call(import.meta.url,"zlib","gzip",buffer,(fail,buffer)=>fail?reject(fail):revert(buffer)));

 export async function decompress(source,target,filter=[])
{let buffer=string(source)?await access(source,"binary"):source;
 let zip=signature(buffer)==="zip";
 filter=[filter].flat();
 if(zip)
 buffer=await(globalThis.DecompressionStream
?compose(gzip=>["writ","read"].map(stream=>
 gzip[stream+"able"]["get"+stream.replace(/^./,infer("toUpperCase"))+"er"]())
,([writable,readable])=>(writable.write(buffer),writable.close(),readable)
,combine(unary,"read"),[],0,induce(async function read(readable,{done,value},expanded,size)
{while(!done)
 expanded.push(value),size+=value.byteLength,{done,value}=await readable.read();
 return expanded.reduce((buffer,array,index,arrays)=>
 buffer.set(array,size+=arrays[index-1]?.byteLength??-size)||buffer
,new Uint8Array(size));
}))(new DecompressionStream("gzip"))
:revert((decompress,reject,buffer)=>
 command.bind(import.meta.url)("zlib","gunzip",buffer,(fail,buffer)=>fail?reject(fail):decompress(buffer)))(buffer));
 let tar=signature(buffer)==="tar";
 if(!tar)
 return buffer;
 let tarstream=await import("stream").then(({Duplex})=>
 [new Duplex(),buffer,null].reduce((duplex,buffer)=>(
 duplex.push(buffer),duplex)));
 let extractor=await import("./isaacs_2011_node-tar.js").then(({Parser})=>new Parser());
 let matched=[];
 let prefix="extracting ";
 let pathspace=(globalThis.process.stdout.columns??100)-prefix.length;
 let folder=await revert((resolve,reject,stream,folder)=>observe.call(stream
,{entry(entry)
{if(filter?.length&&!filter.some(filter=>entry.path.includes(filter)))
 return entry.resume();
 (swarm.primary?delegate.bind(swarm.primary,"print"):print)(entry.path.slice(0,pathspace),prefix.length);
 entry.on("data",function(data){this.push(data.toString("utf-8"))}.bind(
 entry.path.match(/^(.*)\/(.*)/).slice(1).map(path=>
 path.split("/")).reduce((path,[file])=>
 path.reduce((folder,path)=>folder[path]=folder[path]||{}
,folder)[file]=entry.type=="Directory"
?undefined
:entry.type=="SymbolicLink"
?["export *,{default} from \""+entry.linkpath+"\";"]
:[])))
},close(){console.log("\nextracted "+target+".");resolve(folder)}
 }))(tarstream.pipe(extractor),{},globalThis.process.stdout.write(prefix));
 if(target)
 return persist(Object.values(folder)[0],target);
};

 export async function prompt(...context)
{// request context from client interface.
 let {stdin:input,stdout:output}=globalThis.process;
 let {createInterface}=await import("readline");
 let interfaces=[{input,output}].map(createInterface);
 let entries=context.flat().flatMap(term=>compound(term)?Object.entries(term):[[term]]);
 entries=await entries.reduce(record(([field,term])=>
 control(new AbortController(),revert((resolve,reject,abortion,...interfaces)=>
 term?resolve(term):interfaces.forEach(function read(line,index)
{if(!array(index))
 line.write(field+":\n");
 observe.call(line,{line(next)
{let linebreak=index.at?.(-1).length;
 next.length||linebreak
?read(line,[array(index)?index:[],next].flat())
:resolve(note({[field]:[array(index)?index.slice(0,linebreak?undefined:-1):[],next||[]].flat().join("\n")})[field]);
}},{once:true});
})),...interfaces).then(term=>
 [field,term]))
,[]);
 return compose(each("close"),swap(Object.fromEntries(entries)),cede)(...interfaces);
};

 export function print(message,indent=0)
{globalThis.process.stdout.cursorTo?.(indent);
 globalThis.process.stdout.clearLine?.(1);
 globalThis.process.stdout.write(string(message)?message:JSON.stringify(message));
};

 export function bug(...context){debugger;return rank(context);};

 export function flags({execArgv=[]}={})
{return Object.fromEntries(execArgv.filter(match(/^--/)).map(flag=>
 merge(flag.slice(2).split(/ |=/),{1:true},0)));
};

 export var proof=
 {url:
 {relative:{context:["./a.js","file:///b/c.js"],law:["href","file:///b/a.js"],range:"equal"}
 ,parent:{context:["../a.js","file:///b/c.js"],law:["href","file:///a.js"],range:"equal"}
 ,bare:{context:["path"],law:["href","node:path"],range:"equal"}
 ,protocol:{context:["https://a.b/c.js"],law:["href","https://a.b/c.js"],range:"equal"}
 }
 ,rebase:
 {sibling:{context:["./a.js","file:///b/c/d.js"],law:["file:///b/c/a.js"],range:"equal"}
 ,parent:{context:["../a.js","file:///b/c/d.js"],law:["file:///b/a.js"],range:"equal"}
 ,root:{context:["/a.js","file:///b/c/d.js"],law:["file:///a.js"],range:"equal"}
 } 
 ,relate:
 {sibling:{context:["file:///b/a.js","file:///b/c.js"],law:["./a.js"],range:"equal"}
 ,child:{context:["file:///b/c/a.js","file:///b/d.js"],law:["./c/a.js"],range:"equal"}
 ,parent:{context:["file:///b/a.js","file:///b/c/d.js"],law:["../a.js"],range:"equal"}
 }
 ,path:{context:["https://a.b/c/d/?e=1"],law:["/c/d"],range:"equal"}
 ,folder:{context:["/a/b/c.js"],law:["/a/b"],range:"equal"}
 ,file:{context:["/a/b/c.js"],law:["c.js"],range:"equal"}
 ,filename:{context:["/a/b/c.js"],law:["c"],range:"equal"}
 ,query:{context:["https://a.b/?c=1&d=x"],law:[{c:1,d:"x"}],range:"deepEqual"}
 ,flags:{context:[{execArgv:["--a=1","--b","-c"]}],law:[{a:"1",b:true}],range:"deepEqual"}
 ,locate:{context:["./sources.json"],law:[file,"Blik_2023_sources.json"],range:"equal"}
 ,access:{context:[address,true],law:[source=>source.includes("export async function access"),true],range:"equal"}
 };
