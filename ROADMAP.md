## Basic: List of games
1. Have a list of games
2. Games are in a set amount of categories
3. One view: games by category
4. The other view: "Eli Sort" which is the order Eli plays every day \*
5. When the game has been clicked, it has a strikethrough
\* *Extended: Each user has their personal sort mode which is the default (with ability to switch back to category sort)

## Completion tracking
1. Basic
   1. Display links with strikethrough when they have been clicked (or similar)
2. Basic
   1. Persist daily information in a cookie (session?). Games all change at midnight local time.
   2. The list now can be checked off to denote completion
   3. Default
3. Dynamic
   1. Detect when link has been opened and user goes to that tab
   2. When they return, confirm that they just completed that task
   3. Can be disabled
4. With attached action
   1. On confirmation screen, add the ability to set how they did (from set scale)
   2. The scale corresponds to points
   3. Tally and display the "score" on game item in list
   4. Display an aggregate score based off (subjective) points allotted
   5. Can be disabled

## Personalization
1. Without login:
   1. Sort options are default and eli
   2. User sees every link
2. With login:
   1. Set personal sort
   2. Allow hiding games
   3. Archived score/playing history
   4. Disabled features are remembered
   5. Login is just username + password. Email not required (but acct not recoverable without it)