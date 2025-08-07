import { Input } from "../shared/input";
import { Button } from "../shared/button";
import { Card } from "../shared/card";


export default function Home(){
    return(
      <div className='w-screen h-screen flex justify-center items-center flex-col gap-4'>
          <div className="flex gap-2 justify-center items-center self-center bg-[#FBFF80] h-[200px] w-1/3 rounded-4xl">
              <Input/>
              <Button/>
          </div>

          <div>
              <Card text="asklcdnsonn"/>
          </div>
      </div>
  )
}
