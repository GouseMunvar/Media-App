import mongoose, { Document, Schema } from 'mongoose';

export const VIDEO_dIMENSIONS={
    width:1080,
    height:1920,
} as const

export interface IVedio extends Document {
    url: string;
    title:string;
    thumbnailUrl: string;
    description:string;
    controls?:boolean;
   
    transformation?:{
        height:number;
        width:number;
        quality:number;
    }
  
}


const videoSchema=new Schema<IVedio>({
    url:{type:String,required:true},
    title:{type:String,required:true},
    thumbnailUrl:{type:String,required:true},
    description:{type:String,required:true},
    controls:{type:Boolean,default:true},
    transformation:{
        height:{type:Number,default:VIDEO_dIMENSIONS.height},
        width:{type:Number,default:VIDEO_dIMENSIONS.width},
        quality:{type:Number, min:1, max:100}
    },
   
});

const Video=mongoose.model<IVedio>('Video',videoSchema);

export default Video;