#:property PublishAot=false
using System.Runtime.InteropServices;
using System.Diagnostics;
class Core {
 [DllImport("/tmp/mhlab/librule.so")] static extern int evaluate([In]int[] p,[In]int[] l,[Out]int[] o,int n);
 static void Main(){
 foreach(int n in new[]{20,2000}){
 int[] p=Enumerable.Range(0,n).Select(i=>75000+i%100*100).ToArray(),l=Enumerable.Repeat(80000,n).ToArray(),o=new int[n];
 int[] updates=Enumerable.Range(0,20000).Select(i=>(i*31)%n).ToArray();
 int[]? expected=null;
 foreach(string method in new[]{"managed","native","selective","replay"}){
 int run(){
 var x=p.ToArray();int count=evaluate(x,l,o,n);int[]trace=new int[updates.Length];
 List<(int,int)> events=new();
 for(int i=0;i<updates.Length;i++){
 int k=updates[i],v=75000+(i*73+i/n)%10000;
 x[k]=v;
 if(method=="native")count=evaluate(x,l,o,n);
 else if(method=="managed"){count=0;for(int j=0;j<n;j++)count+=(o[j]=x[j]<=l[j]?1:0);}
 else if(method=="selective"){count-=o[k];count+=(o[k]=v<=l[k]?1:0);}
 else {events.Add((k,v));count-=o[k];count+=(o[k]=v<=l[k]?1:0);}
 trace[i]=count;}
 if(method=="replay"){var copy=p.ToArray();foreach(var (j,v) in events)copy[j]=v;if(!copy.SequenceEqual(x))throw new Exception();}
 expected??=trace;if(!expected.SequenceEqual(trace))throw new Exception();return count;}
 run();var times=new List<double>();for(int trial=0;trial<7;trial++){var sw=Stopwatch.StartNew();run();times.Add(sw.Elapsed.TotalMilliseconds);}Console.WriteLine($"{n} {method} {times.Order().ElementAt(3):F3}");
 }}}
}
