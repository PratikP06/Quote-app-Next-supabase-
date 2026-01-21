import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";


export async function GET() {
    const{data , error} = await supabase.from("quote").select("*").order("created_at" ,{ascending:false});

    if(error){
        console.log(error);
        return NextResponse.json({error : error.message} ,{status : 500});

    }

    

    return NextResponse.json(data)
}

export async function POST(req : Request){
    const body = await req.json();
    console.log(body);
    
    const {data , error} = await supabase.from("quote").insert(body).select();

    if(error){
        return NextResponse.json({error : error.message} , {status : 500});

    }
    console.log(data);

    return NextResponse.json(data[0] ,{ status : 201});

}