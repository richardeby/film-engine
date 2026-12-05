/* scenes/musicvideo/moves/index.js [action-potential-lab, 2026-12-04]: the move files FIGURE.load() reads, in order.
   To add a move: write moves/<name>.js (it calls FIGURE.define('<name>', {...})) and add its file name here.
   The contract is FIGURE.md in the lab root. */
(function () {
  'use strict';
  window.FIGURE.MOVE_FILES = [
    // the core moves, merged from the four rigs of "Action Potential" (2026-12-04)
    'idle.js', 'walk.js', 'run.js', 'cheer.js', 'freeze.js', 'flinch.js', 'stepaside.js',
    'deadlift.js', 'juggle.js', 'write.js', 'guitar.js', 'curls.js', 'hammer.js', 'bow.js',
    // the worked example in FIGURE.md
    'clap.js',
    // next moves go below this line (one file each)
    // batch 1 (Codex, 2026-12-04): dance and music
    'bounce.js',
    'twostep.js',
    'steptouch.js',
    'armwave.js',
    'bodyroll.js',
    'headnod.js',
    'hype.js',
    'fistpump.js',
    'pointsky.js',
    // Claude, 2026-12-04: root.yaw's worked example (the whole-body turn)
    'spin.js',
    // batch 2 (Codex, 2026-12-04): everyday gestures and reactions
    'wavehello.js',
    'point.js',
    'beckon.js',
    'shrug.js',
    'nodyes.js',
    'shakeno.js',
    'thumbsup.js',
    'talkhands.js',
    'facepalm.js',
    'thinking.js',
    'idea.js',
    'surprise.js',
    // batch 3 (Codex, 2026-12-04): reactions, emotions and turning
    'celebrate.js',
    'headinhands.js',
    'startle.js',
    'sigh.js',
    'slump.js',
    'confident.js',
    'laugh.js',
    'sad.js',
    'angry.js',
    'lookaround.js',
    'turnaround.js',
    'march.js',
    // batch 4 (Codex, 2026-12-04): basics and getting around
    'jump.js',
    'hop.js',
    'tiptoe.js',
    'sneak.js',
    'skip.js',
    'walkback.js',
    'kneel.js',
    'crouch.js',
    'sit.js',
    'leanwall.js',
    'getup.js',
    'shiftweight.js',
    // batch 5 (Codex, 2026-12-04): the gym
    'squat.js',
    'pushup.js',
    'situp.js',
    'plank.js',
    'jumpingjacks.js',
    'burpee.js',
    'lunge.js',
    'stretch.js',
    'jabcross.js',
    'frontkick.js',
    'ohpress.js',
    'pullup.js',
    // batch 6 (Codex, 2026-12-04): everyday actions with props
    'phonecall.js',
    'texting.js',
    'laptop.js',
    'readbook.js',
    'drinkcoffee.js',
    'carrybox.js',
    'pickup.js',
    'throwball.js',
    'catchball.js',
    'kickball.js',
    'sweep.js',
    'stirpot.js',
    // batch 7 (Codex, 2026-12-04): work, tools and teaching
    'hammernail.js',
    'saw.js',
    'drill.js',
    'sortline.js',
    'magnifier.js',
    'whiteboard.js',
    'pointer.js',
    'pourbeaker.js',
    'stackboxes.js',
    'lever.js',
    'holdup.js',
    'traceair.js',
    // batch 8 (Codex, 2026-12-04): dance (part 2) and sports
    'shuffle.js',
    'airdrums.js',
    'airguitar.js',
    'micrap.js',
    'djscratch.js',
    'crowdwave.js',
    'crowdjump.js',
    'phonesway.js',
    'takebow.js',
    'shootball.js',
    'dribble.js',
    'golfswing.js',
    // batch 9 (Codex, 2026-12-04): sports and getting around
    'sprint.js',
    'crawl.js',
    'liedown.js',
    'sitground.js',
    'stepup.js',
    'ladder.js',
    'batswing.js',
    'footballthrow.js',
    'swim.js',
    'cycle.js',
    'yoga.js',
    'benchpress.js',
    /* batches 10-14 ran IN PARALLEL (Claude, 2026-12-04): their file names were registered here first, so no two runs
       edit this list. A listed file not written yet is skipped (F.load warns; the Node checker says MISSING) */
    // batch 10 (Codex, 2026-12-04): everyday life (part 2)
    'pacing.js', 'pushcart.js', 'opendoor.js', 'washhands.js', 'eat.js', 'pipette.js',
    'measure.js', 'jumprope.js', 'rowing.js', 'dig.js', 'paintroller.js', 'fishing.js',
    // batch 11 (Codex, 2026-12-04): music and dance styles
    'piano.js', 'violin.js', 'drumkit.js', 'conductor.js', 'micstand.js', 'trumpet.js',
    'robot.js', 'floss.js', 'dab.js', 'krump.js', 'salsa.js', 'grapevine.js',
    // batch 12 (Codex, 2026-12-04): emotions and reactions (part 2)
    'scared.js', 'excited.js', 'yawnstretch.js', 'impatient.js', 'victory.js', 'defeat.js',
    'shy.js', 'shiver.js', 'fanself.js', 'disappointed.js', 'embarrassed.js', 'cheerwild.js',
    // batch 13 (Codex, 2026-12-04): work and chores (part 2)
    'mop.js', 'washdishes.js', 'chopveg.js', 'flippancake.js', 'iron.js', 'foldlaundry.js',
    'waterplants.js', 'rake.js', 'wrench.js', 'cashier.js', 'waitertray.js', 'wheelbarrow.js',
    // batch 14 (Codex, 2026-12-04): sports (part 3)
    'tennisserve.js', 'forehand.js', 'volleyspike.js', 'hockeyshot.js', 'skateboard.js', 'ski.js',
    'heavybag.js', 'roundhouse.js', 'kettlebell.js', 'battleropes.js', 'bowling.js', 'darts.js',
    /* batches 15-20 ran IN PARALLEL too (Claude, 2026-12-04), registered here first the same way */
    // batch 15 (Codex, 2026-12-04): everyday life (part 3)
    'brushhair.js', 'checkwatch.js', 'readmap.js', 'takephoto.js', 'umbrella.js', 'groceries.js',
    'hailtaxi.js', 'newspaper.js', 'knockdoor.js', 'unlockdoor.js', 'benchsit.js', 'walktext.js',
    // batch 16 (Codex, 2026-12-04): science and tech
    'microscope.js', 'telescope.js', 'clipboard.js', 'weighscale.js', 'testtube.js', 'tablet.js',
    'mortar.js', 'flippapers.js', 'standingdesk.js', 'joystick.js', 'solder.js', 'beakerswirl.js',
    // batch 17 (Codex, 2026-12-04): sports and play (part 4)
    'climbwall.js', 'canoe.js', 'frisbee.js', 'pingpong.js', 'badminton.js', 'surf.js',
    'snowboard.js', 'hulahoop.js', 'volleybump.js', 'header.js', 'karate.js', 'taichi.js',
    // batch 18 (Codex, 2026-12-04): party and retro dance
    'disco.js', 'twist.js', 'sprinkler.js', 'lawnmower.js', 'runningman.js', 'cabbagepatch.js',
    'charleston.js', 'tutting.js', 'voguing.js', 'toprock.js', 'kickballchange.js', 'conga.js',
    // batch 19 (Codex, 2026-12-04): home life
    'vacuum.js', 'sitsofa.js', 'gaming.js', 'carrybasket.js', 'trashbag.js', 'tieshoes.js',
    'knit.js', 'easel.js', 'pourcoffee.js', 'hangpicture.js', 'openfridge.js', 'selfie.js',
    // batch 20 (Codex, 2026-12-04): the yard and industry
    'torchcut.js', 'weld.js', 'grind.js', 'cranecab.js', 'forklift.js', 'carrysheet.js',
    'loadbin.js', 'signaltruck.js', 'hosedown.js', 'rollbarrel.js', 'strapload.js', 'scalecheck.js',
    /* wave 3, batches 22-26 (batch 21's pair moves are listed in pairs/index.js), in parallel (Claude, 2026-12-04) */
    // batch 22 (Codex, 2026-12-04): kids and play
    'hopscotch.js', 'swingset.js', 'kite.js', 'bubbles.js', 'snowball.js', 'sandcastle.js',
    'skipstone.js', 'hideseek.js', 'yoyo.js', 'paperplane.js', 'tagrun.js', 'scooter.js',
    // batch 23 (Codex, 2026-12-04): the stage and performance
    'magician.js', 'mime.js', 'anchor.js', 'presenter.js', 'standup.js', 'beatbox.js',
    'spotlight.js', 'curtaincall.js', 'puppet.js', 'tapdance.js', 'drummajor.js', 'cheerleader.js',
    // batch 24 (Codex, 2026-12-04): the outdoors
    'windwalk.js', 'catchrain.js', 'slipice.js', 'wade.js', 'hike.js', 'chopwood.js',
    'carrywood.js', 'marshmallow.js', 'stargaze.js', 'plantseed.js', 'binoculars.js', 'warmhands.js',
    // batch 25 (Codex, 2026-12-04): care and health
    'stethoscope.js', 'cpr.js', 'pulsecheck.js', 'thermometer.js', 'meditate.js', 'bandstretch.js',
    'pillcount.js', 'bandage.js', 'wheelchair.js', 'crutches.js', 'sanitize.js', 'walkerframe.js',
    // batch 26 (Codex, 2026-12-04): action and heroics
    'swordslash.js', 'shieldblock.js', 'staffspin.js', 'dodge.js', 'duck.js', 'superlanding.js',
    'flypose.js', 'powerup.js', 'spearthrust.js', 'peekcorner.js', 'ropeclimb.js', 'lasso.js',
    // batch 37 (Codex, 2026-12-04): explaining and teaching
    'sizeshow.js', 'weighoptions.js', 'countbeats.js', 'aircircle.js', 'framehands.js', 'stackideas.js',
    'heartbeat.js', 'mindblown.js', 'listenear.js', 'stopsign.js', 'timeoutt.js', 'checktick.js',
    // batch 38 (Codex, 2026-12-04): dance 4
    'popping.js', 'locking.js', 'dougie.js', 'chacha.js', 'headbang.js', 'jerkdance.js',
    'stomp.js', 'bhangra.js', 'highkick.js', 'breakfreeze.js', 'swingdance.js', 'waltzbox.js',
    // batch 39 (Codex, 2026-12-04): everyday life 3
    'brushteeth.js', 'rollsuitcase.js', 'steerwheel.js', 'busstrap.js', 'pressbutton.js', 'wipebrow.js',
    'sneeze.js', 'crackknuckles.js', 'fixcollar.js', 'shovelsnow.js', 'carrybaby.js', 'pushstroller.js',
  ];
})();
