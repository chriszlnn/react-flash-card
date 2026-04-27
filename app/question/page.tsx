"use client";
import React from 'react'
import FlashCardsData from '@/lib/dummyData'
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Questions() {
  const [index,setIndex]=useState(0);
  const currentData = FlashCardsData[index];
  const dataLength = FlashCardsData.length;

  const handleNext = () => {
    setIndex((prev)=>{
      if(prev < dataLength - 1 ) return prev + 1;
      return prev;
    })
  }



  return (
    <div>
      <h1>Question {currentData.id}</h1>
      <h2>{currentData.question}</h2>
      <Button onClick={handleNext}>Next</Button>
    </div>
  )
}
