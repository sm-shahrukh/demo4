const ancillaryParams = new URLSearchParams(location.search);
const ancillaryBookingCount = Math.max(1, parseInt(ancillaryParams.get('passengers') || ancillaryParams.get('travelers') || '2', 10) || 2);
const ancillaryPassengerCount = Math.max(2, ancillaryBookingCount);

function ancillaryPaymentUrl(selections, meals, baggage) {
  const params = new URLSearchParams(location.search);
  const passengers = ancillaryPassengerCount === 1 ? [selections.ali] : [selections.ali, selections.sara];
  const addons = [];
  let extras = 0;
  for (const passenger of passengers) {
    const meal = meals.find(item => item.id === passenger.mealId);
    const bag = baggage.find(item => item.id === passenger.bagId);
    extras += passenger.seatPrice + (meal?.price || 0) + (bag?.price || 0);
    if (meal && meal.id !== 'none') addons.push(meal.id);
    if (bag && bag.id !== 'none') addons.push(bag.id);
  }
  const fare = Number(params.get('fare') || params.get('price')) || 149000;
  params.set('seats', passengers.map(passenger => passenger.seat).join(','));
  params.set('addons', addons.join(','));
  params.set('extras', String(extras));
  params.set('fare', String(fare));
  params.set('total', String(fare + extras));
  params.set('step', 'payment');
  return 'payment.html?' + params.toString();
}

