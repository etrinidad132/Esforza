# Demo data for the "Log In using Demo" button. Distances and climbs are real
# Google measurements. Running this again resets the demo account and leaves
# everyone else's data alone.

def thumbnail(points, line)
  start, finish = points.first.join(","), points.last.join(",")
  "https://maps.googleapis.com/maps/api/staticmap?size=300x180" \
    "&markers=label:S%7C#{start}&markers=label:E%7C#{finish}" \
    "&path=color:0x000033ff%7Cweight:2%7Cenc:#{ERB::Util.url_encode(line)}"
end

routes = [
  {
    name: "Hudson River Greenway",
    description: "Fort Washington down to Chelsea Piers. Car free and great at sunset.",
    distance: 9.46, time: 51 * 60 + 36, elevation: 327,
    activity_type: "ride", route_type: "road",
    points: [[40.8505, -73.9463], [40.8186, -73.9612], [40.7637, -74.0003], [40.7465, -74.0083]],
    line: 'asixFfsibMxCeZUcCeAPu@r@MeAtAcIiFfBg@|FkD[}@n@|AjAfGnGP`Bo@s@cAe@CzDf@hDhFfEvOvAxAq@|@s@jLKvIJvGtBnJpGdAfAzCdAvBx@|B\\dBV~Ah@fE`A`Df@hBfAjDpArCrBnALfQxKfDf@zBgC`C|@nSpRrKtJlAzC|L`K|ClC~D|EfOtKbDjB|@VnBfBrAr@jGvDnFxCdD`BdEvC|D~BhC|BhEnCpGnEh[vRpi@l]jJjGl_@hUlBU|B^dP|MZdApGhDvBBzBx@rE|C|BnAlXzQvHbGvHjAlBr@bGdCv[jT|AlCYm@`ExFzDtDjj@h^~WvHjCAtCKjBeArKX'
  },
  {
    name: "Fort Tryon to Inwood",
    description: "A hilly run past the Heather Garden.",
    distance: 2.29, time: 22 * 60 + 54, elevation: 183,
    activity_type: "run", route_type: "road",
    points: [[40.8508, -73.9385], [40.8625, -73.9318], [40.8697, -73.9215]],
    line: 'itixFvahbM{FcBmTwEw@]}PiLgBs@IKWYc@y@CMCA]kAc@y@g@k@m@]cAWaBOyA?{APkCn@k@Ck@UaBgBuDmEa@Wo@KS@CY@KjCH`@Tz@p@`@`@`@\\PTRLNXt@h@^BPCFUH?LEHQKRKB_@A]IYSe@y@_AkCYc@I[g@gAqBoBYCs@TUPCFq@\\y@JMAg@[g@|@aArA_DeFpE}FY]gE{GeB_CuGoWa@_AQXe@w@'
  },
  {
    name: "Central Park Ride",
    description: "Around the park, with the climb at Harlem Hill.",
    distance: 8.12, time: 40 * 60 + 36, elevation: 416,
    activity_type: "ride", route_type: "road",
    points: [[40.769, -73.9765], [40.7794, -73.9635], [40.796, -73.952], [40.799, -73.958], [40.783, -73.969], [40.77, -73.9775]],
    line: '{tywFrpobMbBiBmE_FwAqElAaGsAkFaFaDqC_G{FcBoE`AkEuEiC}CwFu@aJ}EqHcGyEqFQ{I{@iEeMaL`^lXth@pZoA~EyBnD}DSwDkGoDq@mGeBmIgHcIaFiCuFBoIwFsGmYiQeGY_E~AqFwAoGkHiFgAkJoCeAkEsAoBy@qBFx@hAvBRz@qBp@NfDz@jDsAjAyEgE}F}@kD`GgA`Kv@lCrCVfA}CpAwBvCUzCMvCjEzBtFnClBdCnI~IdFpDtFhDzAbEr@~B|H|EpFxGZdHSzEjFzCxDnFDnFbHpKjObF~BnKZpA`FdMrG`HjIrCy@jAmB'
  },
  {
    name: "Brooklyn Bridge to Prospect Park",
    description: "City Hall to Grand Army Plaza.",
    distance: 4.72, time: 29 * 60 + 49, elevation: 269,
    activity_type: "ride", route_type: "road",
    points: [[40.7127, -74.0059], [40.6732, -73.9701]],
    line: 'ivnwF|fubMo@`BdAt@JL?H~@R^~@GFCR@DQP[p@{@q@SUgCsBI\\oB{At@sBrCaILRDE`@ZXJ\\V\\D^G`@W~GkJvBoC`B_C`IsKN_@jNiRxBsCxHqKhDqEJE~DyFrCyDbCaEh@g@l@[n@KtCBHJrKTp@ADeI~ADxKPVa]?eCCQz@uo@xH}@\\cXbVqCz@IfFo@jC]hIy@`Ca@~G{@R?d@SzQpEpAb@jFpAlIzBO^Gv@@t@Ln@f@nAdBt@tAPdA@rAQjAe@jAy@LEFuA@oAAg@oBT'
  },
  {
    name: "Washington Heights to Nyack",
    description: "Over the GWB and up 9W for coffee.",
    distance: 24.33, time: (1 * 60 + 52) * 60 + 18, elevation: 1197,
    activity_type: "ride", route_type: "road",
    points: [[40.849, -73.939], [40.952, -73.92], [41.0907, -73.9179]],
    line: 'kiixFdfhbMmDrImC|CbBcAz@lCsWx|BgBhC{@CrCc@mBrAk@n@_UwJmTuNiRaPwJsF{TcCsSkMia@{J}d@tB{\\yCqNpQqWdAgp@eZma@cCgHoAmYv\\uXh\\oKaEuKiGwFeB_FYaJz@qVmHiDu@e[uEmH~C{DuAeX{hA}L}p@oLsHpEsn@cVDq\\}CgAwMpFtAdGnBsIyCmL~EnVbIxb@ZsJpZqn@fnAyx@d}AcMcKmMoViTkUaSuEiK{BiLuHyYc`@{k@aSuLiLsImFceBiIu|@{Dab@kR}JkBiZ__@kOmRgFcBgGVuKvBeVpEib@vJc[f@y[rBoa@~Am[?oSmB_LmEqJjA{_@mE}a@oDoNcEk@vE'
  },
]

workouts = [
  { name: "Morning run in Highbridge Park", description: "Easy morning miles.", distance: 3.1, time: 28 * 60 + 40, elevation: 142, activity_type: "run", days_ago: 1 },
  { name: "Ride to Columbus Circle", description: "Greenway the whole way down.", distance: 6.8, time: 36 * 60 + 15, elevation: 118, activity_type: "ride", days_ago: 3 },
  { name: "Inwood Hill Park hike", description: "Through the woods and along the salt marsh.", distance: 2.6, time: 58 * 60 + 5, elevation: 231, activity_type: "hike", days_ago: 6 },
  { name: "Long run on the Hudson", description: "Out to the Little Red Lighthouse and back.", distance: 6.2, time: 56 * 60 + 48, elevation: 164, activity_type: "run", days_ago: 9 }
]

ActiveRecord::Base.transaction do
  demo = User.find_or_initialize_by(username: "demo")
  demo.update!(password: "password", fname: "Edward", lname: "Trinidad", gender: "M", location: 10032)
  demo.routes.destroy_all
  demo.workouts.destroy_all

  # Oldest first, so the newest lands on top of the feed
  routes.reverse.each_with_index do |route, index|
    saved_at = (routes.size - index).days.ago
    points = route[:points]
    record = demo.routes.create!(
      **route.except(:points, :line),
      thumbnail: thumbnail(points, route[:line]), created_at: saved_at, updated_at: saved_at
    )
    points.each_with_index { |(lat, lng), sequence| record.locations.create!(sequence:, lat:, lng:) }
  end

  workouts.each do |workout|
    day = workout[:days_ago].days.ago
    demo.workouts.create!(**workout.except(:days_ago), date_created: day, created_at: day, updated_at: day)
  end
end

puts "Demo account is ready"
