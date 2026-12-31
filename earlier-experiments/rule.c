int evaluate(const int *prices,const int *limits,int *output,int n){
 int count=0;
 for(int i=0;i<n;i++) count+=(output[i]=prices[i]<=limits[i]);
 return count;
}
