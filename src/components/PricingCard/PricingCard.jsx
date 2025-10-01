import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({pricing}) => {
    const {name, price, description, features}= pricing
    return (
        <div className='flex flex-col border bg-amber-600 rounded-2xl p-4'>
            {/* card header */}
            <div>
                <h2 className='text-5xl'>{name}</h2>
                <h2 className='text-3xl'>{price}</h2>
            </div>
            {/* card body */}
            <div className='bg-amber-400 rounded-2xl mt-10 p-4 flex-1'>
                <p>{description}</p>
                {
                    features.map((feature, index)=> <PricingFeature 
                    key={index}
                    feature={feature}></PricingFeature>)
                }
            </div>
            <button className="btn btn-block rounded-3xl mt-3">Subscribe</button>
            
        </div>
    );
};

export default PricingCard;