interface ICard{
    text:string
}

export const Card = ({text}:ICard) => {
    return(
        <div className="bg-[#FBFF80] w-[500px] h-[200px] rounded-4xl flex justify-center items-center text-center" >
            {text}
        </div>
    )
}
