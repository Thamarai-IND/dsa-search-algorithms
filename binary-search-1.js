/**
 * Linear Search will not be helpful long search it will consume more time and it is not efficient
 * Binary Search is an optimized version of Linear Search.
 * when you are going to use binary search algorithm, then your array should be as sorted array. After that only binary search operation we can do and it will work.
 * Binary Search will not work for unsorted array's and use sorted array's for binary search
 * Use Cases: Mobile phone contact list using binary search algorithm.
 * 
 * time complexity for binary search - Big O(logn)
 * O(logn) : 
 *  If you have a sorted array and you want to find a specific element, instead of checking each element one by one, you can use binary search.
 *  Binary search looks at the middle of the array first. If the target is smaller, it discards the right half; if larger, it discards the left half. Each step cuts the array size in half.
 *  So the number of steps needed to find the element is proportional to log𝑛, where 𝑛 is the size of the array.
 * 
 *  Example
        Array: [2, 5, 12, 18, 23, 30, 36, 42, 47, 53]  
        Target: 23

        Check middle → 36 (too big, discard right half).

        New array → [2, 5, 12, 18, 23]. Middle → 12 (too small, discard left half).

        New array → [18, 23]. Middle → 18 (too small).

        Leftover → [23]. Found target.

        Only 4 steps instead of checking all 10 elements. That’s O(log n) efficiency.
 * 
 */


let arr = [2,4,6,8,10,12,14,16,18,20];
let target = 18;
let start = 0;
let end = arr.length - 1;
let mid;
while(start<=end) {
    mid = Math.floor((start+end)/2);

    if(arr[mid] == target){
        console.log("Target found at index : ",mid);
        break;
    }
    else if(arr[mid] < target)
        start = mid + 1;
    else if(arr[mid] > target)
        end = mid -1;
}   
