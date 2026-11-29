import React from 'react'
import '../styles/Plans.css'

const Plans = () => {
  return (
    <section className='section plan-section' id='pricing'>
        <div className='plan-container'>
            <div className='plan-heading'>
                <span>Appreciative Plans</span>
                <h2>Choose the Plan That Works for You</h2>
            </div>
            <div className='plan-grid'>
                <div className='plan-card'>
                    <h3>Basic Plan</h3>
                    <p className='plan-price'>$9.99/month</p>
                    <ul className='plan-features'>
                        <li>Up to 5 habits</li>
                        <li>Daily check-ins</li>
                        <li>Simple progress view</li>
                    </ul>
                    <button className='plan-button'>Choose Plan</button>
                </div>
                <div className='plan-card'>
                    <h3>Standard Plan</h3>
                    <p className='plan-price'>$19.99/month</p>
                    <ul className='plan-features'>
                        <li>Up to 10 habits</li>
                        <li>Weekly summaries</li>
                        <li>Advanced analytics</li>
                        <li>Priority customer support</li>
                    </ul>
                    <button className='plan-button'>Choose Plan</button>
                </div>
                <div className='plan-card'>
                    <h3>Premium Plan</h3>
                    <p className='plan-price'>$29.99/month</p>
                    <ul className='plan-features'>
                        <li>Up to 20 habits</li>
                        <li>Monthly reports</li>
                        <li>Personalized recommendations</li>
                        <li>Shared habit spaces</li>
                        <li>Team encouragement</li>
                    </ul>
                    <button className='plan-button'>Choose Plan</button>
                </div>
            </div>
            <div className='plan-footer'>
                <p>All plans come with a 30-day money-back guarantee.</p>
                <p>For more information, please contact our support team.</p>
            </div>
        </div>
    </section>
  )
}

export default Plans