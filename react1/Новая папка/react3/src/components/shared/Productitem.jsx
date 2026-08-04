import { Trash2, SquarePen, Info } from 'lucide-react';



const Productitem = ({ item }) => {
    return (
        <div className='text-center'>
           <img className="'w-[400px]'" src={item.img} />
           <h1 className='text-lg font-bold'>{item.title}</h1>
           <div className='flex items-center justify-center gap-2' >
            <Trash2 className='cursor-pointer' color='red' />
            <SquarePen className='cursor-pointer' color='blue' />
            <h1 className='text-lg font-bold'>{item.price}</h1>
            <input type="checkbox" checked={item.favorite} />
            <Info className='cursor-pointer' color='gray' />
           </div>
        </div>
    );
}
export default Productitem