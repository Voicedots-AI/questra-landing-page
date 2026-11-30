$ErrorActionPreference = 'Stop'
$filmRoot = Split-Path $PSScriptRoot -Parent
$folder = Join-Path $filmRoot 'out/ravi'
$scenes = Get-Content (Join-Path $folder 'manifest.json') -Raw | ConvertFrom-Json
$voice = New-Object -ComObject SAPI.SpVoice
$token = New-Object -ComObject SAPI.SpObjectToken
$token.SetId('HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Speech_OneCore\Voices\Tokens\MSTTS_V110_enIN_RaviM')
$voice.Voice = $token
$records = @()
foreach ($scene in $scenes) {
 for ($i=0; $i -lt $scene.cues.Count; $i++) {
  $cue = $scene.cues[$i]
  $next = if ($i+1 -lt $scene.cues.Count) { $scene.cues[$i+1].at } else { $scene.duration - 0.3 }
  $available = $next - $cue.at - 0.08
  $path = Join-Path $folder ('scene-{0:00}-cue-{1:00}.wav' -f $scene.id,$i)
  $rate = 0
  do {
   $voice.Rate = $rate
   $stream = New-Object -ComObject SAPI.SpFileStream
   $stream.Open($path,3)
   try {
    $voice.AudioOutputStream = $stream
    $null = $voice.Speak($cue.text)
   } finally { $stream.Close() }
   $duration = [double](& ffprobe -v error -show_entries format=duration -of csv=p=0 $path)
   if ($LASTEXITCODE -ne 0) { throw "Invalid audio: $path" }
   if ($duration -le $available) { break }
   $rate++
  } while ($rate -le 5)
  if ($duration -gt $available) { throw "Cue does not fit scene $($scene.id), cue $i" }
  $records += [pscustomobject]@{scene=$scene.id;cue=$i;at=$cue.at;text=$cue.text;duration=$duration;rate=$rate;file=[IO.Path]::GetFileName($path)}
 }
 Write-Output "Scene $($scene.id) narration generated"
}
$records | ConvertTo-Json -Depth 5 | Set-Content -Encoding utf8 (Join-Path $folder 'timing.json')
