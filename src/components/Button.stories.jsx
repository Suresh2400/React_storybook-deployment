import React from "react";
import Button from "./Button";
import { Children } from "react";

export default{
    title:'button',
    component:Button
}
export const primary=()=><Button variant='primary'>Primary</Button>
export const Secondary=()=><Button variant='secondary'>Secondary</Button>
export const Success=()=><Button variant='success'>Success</Button>
export const Danger=()=><Button variant='danger'>Danger</Button>
export const Log=()=>(
    <Button variant='primary' onClick={()=>console.log('Button Clicked')}>Console_Addon</Button>
)

const Template=args=><Button {...args}/>
export const PrimaryA=Template.bind({})
PrimaryA.args={
    variant:'primary',
    Children:'Primary Args'
}

export const SecondaryA=Template.bind({})
SecondaryA.args={
    variant:'secondary',
    Children:'Primary Args'
}