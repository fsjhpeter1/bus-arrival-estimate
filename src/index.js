/**
 * Estimate bus arrival.
 * @param {object} o
 * @param {number} o.distanceMeters remaining distance along route
 * @param {number} [o.speedKmh=25] average moving speed
 * @param {number} [o.stopsRemaining=0] stops before yours
 * @param {number} [o.dwellSecondsPerStop=20] dwell time per stop
 * @param {number} [o.trafficFactor=1] >1 means slower traffic
 * @returns {{seconds:number,minutes:number,eta:Date}}
 */
export function estimateArrival({distanceMeters,speedKmh=25,stopsRemaining=0,dwellSecondsPerStop=20,trafficFactor=1,now=new Date()}={}){
  if(!(distanceMeters>=0)) throw new RangeError('distanceMeters must be >= 0');
  if(!(speedKmh>0)) throw new RangeError('speedKmh must be > 0');
  if(!(trafficFactor>0)) throw new RangeError('trafficFactor must be > 0');
  const driveSeconds=(distanceMeters/1000)/speedKmh*3600*trafficFactor;
  const seconds=Math.round(driveSeconds+stopsRemaining*dwellSecondsPerStop);
  return {seconds,minutes:Math.ceil(seconds/60),eta:new Date(now.getTime()+seconds*1000)};
}
/** Human label like Taiwan bus apps: 即將進站 / 約 N 分鐘. */
export function arrivalLabel(estimate){
  if(estimate.seconds<60) return '即將進站';
  return '約 '+estimate.minutes+' 分鐘';
}
