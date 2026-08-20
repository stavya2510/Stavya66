void main()
{
    print('Enter a number');
    int n=5;
    List<int>numbers=[];
    int sum=0;
    for(int i=1;i<=n;i++)
    {
        numbers.add(i);
        sum+=i;
    }
    print("Numbers:$numbers");
}